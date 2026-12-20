/* TEACHERS - loads teacher profiles from the school database */

(function () {

    const SUPABASE_URL = "https://ndjlqjhtwbvmgxufyozm.supabase.co";
    const SUPABASE_KEY = "sb_publishable_uA_FiegprAaWYu_z0_5RyQ_yoaJW2lz";

    const grid = document.getElementById("teacherGrid");

    if (!grid) return;

    function showStatus(text) {
        grid.textContent = "";
        const p = document.createElement("p");
        p.className = "teacher-status";
        p.textContent = text;
        grid.appendChild(p);
    }

    function initials(name) {
        return String(name || "?")
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map(function (word) { return word.charAt(0); })
            .join("")
            .toUpperCase();
    }

    function makeInitials(name) {
        const box = document.createElement("div");
        box.className = "teacher-initials";
        box.textContent = initials(name);
        return box;
    }

    function makeCard(teacher) {

        const card = document.createElement("article");
        card.className = "teacher-card";

        const photo = document.createElement("div");
        photo.className = "teacher-photo";

        if (teacher.photo_url) {

            const img = document.createElement("img");
            img.src = teacher.photo_url;
            img.alt = teacher.full_name || "Teacher";
            img.loading = "lazy";
            img.decoding = "async";

            img.addEventListener("error", function () {
                photo.textContent = "";
                photo.appendChild(makeInitials(teacher.full_name));
            });

            photo.appendChild(img);

        } else {
            photo.appendChild(makeInitials(teacher.full_name));
        }

        const name = document.createElement("h3");
        name.textContent = teacher.full_name || "";

        const subject = document.createElement("p");
        subject.className = "teacher-subject";
        subject.textContent = [
            teacher.subject,
            teacher.grade_level ? "Grade " + teacher.grade_level : ""
        ].filter(Boolean).join(" · ");

        card.appendChild(photo);
        card.appendChild(name);
        card.appendChild(subject);

        [teacher.qualification, teacher.experience].forEach(function (text) {
            if (!text) return;
            const line = document.createElement("p");
            line.className = "teacher-detail";
            line.textContent = text;
            card.appendChild(line);
        });

        if (teacher.bio) {
            const bio = document.createElement("p");
            bio.className = "teacher-bio";
            bio.textContent = teacher.bio;
            card.appendChild(bio);
        }

        return card;
    }

    fetch(
        SUPABASE_URL +
        "/rest/v1/school_teachers" +
        "?select=full_name,subject,grade_level,qualification,experience,bio,photo_url" +
        "&order=created_at.asc&limit=100",
        { headers: { apikey: SUPABASE_KEY } }
    )
        .then(function (response) {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.json();
        })
        .then(function (teachers) {

            if (!teachers.length) {
                showStatus("Teacher profiles are coming soon.");
                return;
            }

            grid.textContent = "";

            teachers.forEach(function (teacher) {
                grid.appendChild(makeCard(teacher));
            });

        })
        .catch(function () {
            showStatus("Teacher profiles are not available right now.");
        });

})();
