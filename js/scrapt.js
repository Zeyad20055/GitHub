
    // تبديل الوضع الداكن والفاتح
    const toggleBtn = document.getElementById("toggleTheme");
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("light");
      localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
    });

    if (localStorage.getItem("theme") === "light") {
      document.body.classList.add("light");
    }

    // عرض / إخفاء كلمة المرور
    document.getElementById("showPassword").addEventListener("click", () => {
      const pass = document.getElementById("password");
      pass.type = pass.type === "password" ? "text" : "password";
    });

    // البحث عن مستخدم GitHub
    document.getElementById("search").addEventListener("click", async () => {
      const username = document.getElementById("username").value.trim();
      const result = document.getElementById("result");

      if (!username) {
        result.innerHTML = "<p>⚠️ من فضلك اكتب اسم المستخدم أولاً</p>";
        return;
      }

      result.innerHTML = "<p>⏳ جاري البحث...</p>";

      try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        const data = await res.json();

        if (data.message === "Not Found") {
          result.innerHTML = "<p>❌ المستخدم غير موجود</p>";
        } else {
          result.innerHTML = `
            <img src="${data.avatar_url}" width="100">
            <h3>${data.login}</h3>
            <p>${data.bio || "لا توجد سيرة ذاتية متاحة"}</p>
            <a href="${data.html_url}" target="_blank" style="color:#0d6efd;text-decoration:none;font-weight:bold;">زيارة الملف الشخصي</a>
          `;
        }
      } catch {
        result.innerHTML = "<p>⚠️ حدث خطأ أثناء الاتصال بالشبكة</p>";
      }
    });
