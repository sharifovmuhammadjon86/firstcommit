// Массиви локалӣ (local array)
const localVacancies = [
    {
        title: "Junior Frontend-разработчик",
        salary: "от 4500 сомони",
        company: "Pamir Studio",
        skills: ["HTML", "CSS", "JavaScript"],
        remote: true
    },
    {
        title: "Стажёр JavaScript",
        salary: "от 2500 сомони",
        company: "Somon Digital",
        skills: ["JavaScript", "Git"],
        remote: false
    },
    {
        title: "Верстальщик сайтов",
        salary: "от 3500 сомони",
        company: "Агентство «Ранг»",
        skills: ["HTML", "CSS", "Figma"],
        remote: false
    },
    {
        title: "Junior React-разработчик",
        salary: "от 6000 сомони",
        company: "Navo Tech",
        skills: ["JavaScript", "React"],
        remote: true
    }
];

// Пайваст кардани Tailwind CSS тавассути JavaScript
const tailwindScript = document.createElement("script");
tailwindScript.src = "https://cdn.tailwindcss.com";
document.head.append(tailwindScript);

// Танзими асосии саҳифа
document.body.classList.add("bg-[#f4f5f7]", "text-[#1d2023]", "font-sans", "m-0", "p-0");

// Панели болоӣ (Navbar)
const navbar = document.createElement("nav");
navbar.classList.add("bg-white", "border-b", "border-[#e5e7eb]", "py-4", "px-5");

const navInner = document.createElement("div");
navInner.classList.add("max-w-[820px]", "mx-auto", "flex", "justify-between", "items-center");

const logo = document.createElement("a");
logo.href = "#";
logo.classList.add("text-lg", "font-extrabold", "tracking-tight", "no-underline");
logo.innerHTML = `<span class="text-[#1d2023]">kor</span><span class="text-[#c8102e]">.tj</span>`;

const regionText = document.createElement("span");
regionText.classList.add("text-[13px]", "text-[#6b7280]");
regionText.textContent = "Работа в Таджикистане";

navInner.append(logo, regionText);
navbar.append(navInner);

// Контейнери асосии саҳифа
const container = document.createElement("div");
container.classList.add("max-w-[820px]", "mx-auto", "py-9", "px-5");

// Сарлавҳа ва маълумоти умумӣ
const header = document.createElement("header");
header.classList.add("mb-7");

const mainTitle = document.createElement("h1");
mainTitle.classList.add("text-[28px]", "font-extrabold", "text-[#181b1e]", "leading-tight", "mb-2");
mainTitle.textContent = "Вакансии для начинающих разработчиков";

const companiesLine = document.createElement("p");
companiesLine.classList.add("companies-line", "text-sm", "text-[#6b7280]", "mb-4");

const remoteBadge = document.createElement("span");
remoteBadge.classList.add(
    "remote-badge",
    "inline-block",
    "bg-white",
    "border",
    "border-[#e5e7eb]",
    "rounded-md",
    "py-1.5",
    "px-3",
    "text-xs",
    "font-semibold",
    "text-[#374151]",
    "shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
);

header.append(mainTitle, companiesLine, remoteBadge);

// Рӯйхати кортҳои вакансияҳо
const listContainer = document.createElement("main");
listContainer.classList.add("vacancies-list", "flex", "flex-col", "gap-4");

container.append(header, listContainer);
document.body.append(navbar, container);

// Функсияи асосии get(data)
function get(data) {
    const companiesEl = document.querySelector(".companies-line");
    const remoteEl = document.querySelector(".remote-badge");
    const listEl = document.querySelector(".vacancies-list");

    listEl.innerHTML = "";

    // Рӯйхати ширкатҳо бо textContent
    const companies = data.map(item => item.company).join(", ");
    companiesEl.textContent = `Компании: ${companies}`;

    // Шумораи корҳои фосилавӣ (из дома)
    const remoteCount = data.filter(item => item.remote).length;
    remoteEl.textContent = `Можно работать из дома: ${remoteCount} из ${data.length}`;

    // Сохтани кортҳо бо createElement, classList, innerHTML ва append
    data.forEach(item => {
        const card = document.createElement("div");
        card.classList.add(
            "bg-white",
            "border",
            "border-[#e5e7eb]",
            "rounded-xl",
            "p-6",
            "shadow-[0_1px_3px_rgba(0,0,0,0.02)]",
            "hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)]",
            "transition",
            "duration-200"
        );

        const skillsText = item.skills.join(" · ");

        card.innerHTML = `
            <h2 class="text-[17px] font-bold text-[#1e4e8c] mb-1.5">${item.title}</h2>
            <p class="text-[15px] font-bold text-[#181b1e] mb-1.5">${item.salary}</p>
            <p class="text-[13px] text-[#6b7280] mb-3.5">${item.company}</p>
            <div class="mb-4">
                <span class="inline-block bg-[#f3f4f6] text-[#374151] text-xs font-medium py-1 px-2.5 rounded">
                    ${skillsText}
                </span>
            </div>
            <button class="apply-btn bg-[#c8102e] hover:bg-[#a60d26] text-white text-[13px] font-semibold py-2 px-5 rounded-md transition cursor-pointer">
                Откликнуться
            </button>
        `;

        // Ҳодисаи пахши тугмаи "Откликнуться"
        const btn = card.querySelector(".apply-btn");
        btn.addEventListener("click", () => {
            btn.textContent = "Отклик отправлен ✓";
            btn.classList.remove("bg-[#c8102e]", "hover:bg-[#a60d26]");
            btn.classList.add("bg-emerald-600");
        });

        listEl.append(card);
    });
}

// Ҷеғ задани функсия бо массиви локалӣ
get(localVacancies);