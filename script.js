// Supabase для портфолио. Вставьте Project URL и Publishable key из Supabase → Settings → API Keys.
document.addEventListener("DOMContentLoaded", () => {
  const SUPABASE_URL = "https://zldvqdbclqcufarwjgqu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pB-E_wCFyeNUMI5pj1rhng_O77mlnsc";
  const $ = (id) => document.getElementById(id);
  const status = $("formStatus");
  const adminStatus = $("adminStatus");
  const resetPanel = $("passwordResetPanel");
  const records = $("adminRecords");
  const feedbackForm = $("feedbackForm");

  const configured =
    window.supabase &&
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("ВСТАВЬТЕ") &&
    SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_");

  if (!configured) {
    if (status) status.textContent = "Для реального сохранения подключите Supabase: вставьте Project URL и Publishable key в script.js.";
    if (adminStatus) adminStatus.textContent = "Сначала настройте Supabase URL и Publishable key в script.js.";
    return;
  }

  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

  if (status) status.textContent = "Supabase подключён. Можно отправить отзыв.";
  if (adminStatus) adminStatus.textContent = "Введите email и пароль владельца Supabase.";

  // Письмо восстановления вернёт пользователя на эту же страницу.
  const recoveryMode = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
  if (recoveryMode && resetPanel) {
    resetPanel.hidden = false;
    resetPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    if ($("passwordResetStatus")) $("passwordResetStatus").textContent = "Введите новый пароль.";
  }

  feedbackForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!feedbackForm.reportValidity()) return;

    const payload = {
      name: $("visitorName").value.trim(),
      topic: $("feedbackTopic").value.trim() || null,
      message: $("feedbackMessage").value.trim()
    };

    if (!payload.name || !payload.message) {
      status.textContent = "Заполните имя и текст отзыва.";
      return;
    }

    status.textContent = "Отправка отзыва…";
    const { error } = await db.from("portfolio_feedback").insert(payload);
    if (error) {
      status.textContent = "Не удалось сохранить отзыв: " + error.message;
    } else {
      status.textContent = "Спасибо! Отзыв успешно сохранён.";
      feedbackForm.reset();
    }
  });

  async function loadRecords() {
    if (!records || !adminStatus) return;
    adminStatus.textContent = "Загружаю отзывы…";
    const { data, error } = await db
      .from("portfolio_feedback")
      .select("id,name,topic,message,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      adminStatus.textContent = "Ошибка загрузки: " + error.message;
      return;
    }

    records.replaceChildren();
    if (!data || data.length === 0) {
      records.textContent = "Отзывов пока нет.";
      adminStatus.textContent = "Загружено записей: 0.";
      return;
    }

    data.forEach((item) => {
      const article = document.createElement("article");
      article.className = "admin-record";

      const title = document.createElement("strong");
      title.textContent = item.name + (item.topic ? " — " + item.topic : "");

      const message = document.createElement("p");
      message.textContent = item.message;

      const edit = document.createElement("button");
      edit.type = "button";
      edit.textContent = "Изменить";
      edit.addEventListener("click", async () => {
        const changed = prompt("Изменить текст отзыва:", item.message);
        if (changed === null || !changed.trim()) return;
        const { error: updateError } = await db
          .from("portfolio_feedback")
          .update({ message: changed.trim() })
          .eq("id", item.id);
        adminStatus.textContent = updateError ? "Ошибка изменения: " + updateError.message : "Отзыв изменён.";
        if (!updateError) await loadRecords();
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "secondary";
      remove.textContent = "Удалить";
      remove.addEventListener("click", async () => {
        if (!confirm("Удалить этот отзыв?")) return;
        const { error: deleteError } = await db
          .from("portfolio_feedback")
          .delete()
          .eq("id", item.id);
        adminStatus.textContent = deleteError ? "Ошибка удаления: " + deleteError.message : "Отзыв удалён.";
        if (!deleteError) await loadRecords();
      });

      article.append(title, message, edit, remove);
      records.append(article);
    });

    adminStatus.textContent = "Загружено отзывов: " + data.length + ".";
  }

  $("adminLogin")?.addEventListener("click", async () => {
    const email = $("adminEmail")?.value.trim();
    const password = $("adminPassword")?.value;
    if (!email || !password) {
      adminStatus.textContent = "Введите email и пароль.";
      return;
    }

    adminStatus.textContent = "Выполняется вход…";
    const { error } = await db.auth.signInWithPassword({ email, password });
    if (error) {
      adminStatus.textContent = "Ошибка входа: " + error.message;
      return;
    }
    adminStatus.textContent = "Вход выполнен.";
    await loadRecords();
  });

  $("adminRefresh")?.addEventListener("click", async () => {
    const { data } = await db.auth.getSession();
    if (!data.session) {
      adminStatus.textContent = "Сначала войдите в панель владельца.";
      return;
    }
    await loadRecords();
  });

  $("adminLogout")?.addEventListener("click", async () => {
    const { error } = await db.auth.signOut();
    if (error) {
      adminStatus.textContent = "Ошибка выхода: " + error.message;
      return;
    }
    records?.replaceChildren();
    adminStatus.textContent = "Вы вышли из панели владельца.";
  });

  $("forgotPassword")?.addEventListener("click", async () => {
    const email = $("adminEmail")?.value.trim();
    if (!email) {
      adminStatus.textContent = "Сначала введите email владельца.";
      $("adminEmail")?.focus();
      return;
    }

    adminStatus.textContent = "Отправляю письмо для восстановления…";
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo });
    adminStatus.textContent = error
      ? "Не удалось отправить письмо: " + error.message
      : "Письмо для восстановления отправлено. Проверьте Gmail и папку «Спам».";
  });

  $("saveNewPassword")?.addEventListener("click", async () => {
    const password = $("newAdminPassword")?.value || "";
    if (password.length < 8) {
      $("passwordResetStatus").textContent = "Пароль должен содержать не менее 8 символов.";
      return;
    }

    $("passwordResetStatus").textContent = "Сохраняю новый пароль…";
    const { error } = await db.auth.updateUser({ password });
    if (error) {
      $("passwordResetStatus").textContent = "Не удалось изменить пароль: " + error.message;
      return;
    }

    $("passwordResetStatus").textContent = "Новый пароль сохранён. Теперь можно войти в панель владельца.";
    $("newAdminPassword").value = "";
    history.replaceState(null, "", window.location.pathname + window.location.search);
    if (adminStatus) adminStatus.textContent = "Пароль обновлён. Войдите с новым паролем.";
  });
});
