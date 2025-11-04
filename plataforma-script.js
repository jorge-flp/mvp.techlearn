// Course data
const courses = [
  {
    id: 1,
    title: "Python para Iniciantes",
    category: "Programação",
    description: "Aprenda Python do zero com projetos práticos",
    level: "Básico",
    duration: "40h",
    icon: "🐍",
    plan: "basico",
  },
  {
    id: 2,
    title: "JavaScript Moderno",
    category: "Programação",
    description: "Domine ES6+ e frameworks modernos",
    level: "Intermediário",
    duration: "60h",
    icon: "⚡",
    plan: "intermediario",
  },
  {
    id: 3,
    title: "DevOps Essencial",
    category: "DevOps",
    description: "CI/CD, Docker, Kubernetes e mais",
    level: "Intermediário",
    duration: "50h",
    icon: "🚀",
    plan: "intermediario",
  },
  {
    id: 4,
    title: "Segurança Cibernética",
    category: "Segurança",
    description: "Proteja sistemas e dados contra ameaças",
    level: "Avançado",
    duration: "70h",
    icon: "🔒",
    plan: "premium",
  },
  {
    id: 5,
    title: "React Avançado",
    category: "Frontend",
    description: "Hooks, Context API e performance",
    level: "Avançado",
    duration: "55h",
    icon: "⚛️",
    plan: "premium",
  },
  {
    id: 6,
    title: "Banco de Dados SQL",
    category: "Backend",
    description: "PostgreSQL, MySQL e otimização",
    level: "Básico",
    duration: "45h",
    icon: "🗄️",
    plan: "basico",
  },
  {
    id: 7,
    title: "Cloud Computing AWS",
    category: "Cloud",
    description: "EC2, S3, Lambda e arquitetura cloud",
    level: "Intermediário",
    duration: "65h",
    icon: "☁️",
    plan: "intermediario",
  },
  {
    id: 8,
    title: "Machine Learning",
    category: "IA",
    description: "Algoritmos e aplicações práticas",
    level: "Avançado",
    duration: "80h",
    icon: "🤖",
    plan: "premium",
  },
]

// User state
let currentUser = null
let userPlan = null

// Load courses on page load
document.addEventListener("DOMContentLoaded", () => {
  loadCourses()
  setupSmoothScroll()
})

// Load courses into grid
function loadCourses() {
  const coursesGrid = document.getElementById("coursesGrid")
  if (!coursesGrid) return

  coursesGrid.innerHTML = courses
    .map(
      (course) => `
        <div class="course-card" onclick="viewCourse(${course.id})">
            <div class="course-image">${course.icon}</div>
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-footer">
                    <span class="course-level">📊 ${course.level}</span>
                    <span class="course-duration">⏱️ ${course.duration}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Modal functions
function showLogin() {
  closeModal("signupModal")
  document.getElementById("loginModal").style.display = "block"
}

function showSignup() {
  closeModal("loginModal")
  document.getElementById("signupModal").style.display = "block"
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none"
}

// Close modal when clicking outside
window.onclick = (event) => {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none"
  }
}

// Handle login
function handleLogin(event) {
  event.preventDefault()
  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  // Simulate login
  currentUser = {
    name: email.split("@")[0],
    email: email,
    plan: "basico",
  }

  closeModal("loginModal")
  showDashboard()
}

// Handle signup
function handleSignup(event) {
  event.preventDefault()
  const name = document.getElementById("signupName").value
  const email = document.getElementById("signupEmail").value

  // Simulate signup
  currentUser = {
    name: name,
    email: email,
    plan: "basico",
  }

  closeModal("signupModal")
  showDashboard()
}

// Select plan
function selectPlan(plan) {
  if (!currentUser) {
    showSignup()
    return
  }

  userPlan = plan
  currentUser.plan = plan
  alert(`Plano ${plan.charAt(0).toUpperCase() + plan.slice(1)} selecionado com sucesso!`)
  showDashboard()
}

// Show dashboard
function showDashboard() {
  document.querySelector(".navbar").style.display = "none"
  document.querySelector(".hero").style.display = "none"
  document.querySelector(".courses-section").style.display = "none"
  document.querySelector(".plans-section").style.display = "none"
  document.querySelector(".about-section").style.display = "none"
  document.querySelector(".footer").style.display = "none"

  const dashboard = document.getElementById("dashboard")
  dashboard.style.display = "flex"

  document.getElementById("userName").textContent = currentUser.name
  document.getElementById("userPlan").textContent =
    `Plano ${currentUser.plan.charAt(0).toUpperCase() + currentUser.plan.slice(1)}`

  showDashSection("overview")
}

// Show dashboard section
function showDashSection(section) {
  // Update active link
  document.querySelectorAll(".dash-link").forEach((link) => {
    link.classList.remove("active")
  })
  event.target.closest(".dash-link").classList.add("active")

  const content = document.getElementById("dashboardContent")
  const titles = {
    overview: "Visão Geral",
    "meus-cursos": "Meus Cursos",
    explorar: "Explorar Cursos",
    certificados: "Certificados",
    perfil: "Perfil",
  }

  document.getElementById("dashboardTitle").textContent = titles[section]

  switch (section) {
    case "overview":
      content.innerHTML = getOverviewContent()
      break
    case "meus-cursos":
      content.innerHTML = getMyCursosContent()
      break
    case "explorar":
      content.innerHTML = getExplorarContent()
      break
    case "certificados":
      content.innerHTML = getCertificadosContent()
      break
    case "perfil":
      content.innerHTML = getPerfilContent()
      break
  }
}

// Dashboard content generators
function getOverviewContent() {
  const availableCourses = courses.filter((c) => {
    if (currentUser.plan === "premium") return true
    if (currentUser.plan === "intermediario") return c.plan !== "premium"
    return c.plan === "basico"
  })

  return `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-bottom: 2rem;">
            <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: var(--shadow);">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">📚 Cursos Disponíveis</h3>
                <p style="font-size: 2.5rem; font-weight: bold;">${availableCourses.length}</p>
            </div>
            <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: var(--shadow);">
                <h3 style="color: var(--success-color); margin-bottom: 1rem;">✅ Cursos Concluídos</h3>
                <p style="font-size: 2.5rem; font-weight: bold;">0</p>
            </div>
            <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: var(--shadow);">
                <h3 style="color: var(--warning-color); margin-bottom: 1rem;">⏳ Em Progresso</h3>
                <p style="font-size: 2.5rem; font-weight: bold;">0</p>
            </div>
        </div>
        <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: var(--shadow);">
            <h3 style="margin-bottom: 1rem;">🎯 Comece sua jornada</h3>
            <p style="color: var(--gray); margin-bottom: 1rem;">Explore os cursos disponíveis no seu plano e comece a aprender hoje!</p>
            <button onclick="showDashSection('explorar')" style="padding: 0.8rem 2rem; background: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                Explorar Cursos
            </button>
        </div>
    `
}

function getMyCursosContent() {
  return `
        <div style="background: white; padding: 3rem; border-radius: 12px; box-shadow: var(--shadow); text-align: center;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">📚</div>
            <h3 style="margin-bottom: 1rem;">Nenhum curso iniciado ainda</h3>
            <p style="color: var(--gray); margin-bottom: 2rem;">Comece a explorar nossos cursos e inicie sua jornada de aprendizado!</p>
            <button onclick="showDashSection('explorar')" style="padding: 0.8rem 2rem; background: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                Explorar Cursos
            </button>
        </div>
    `
}

function getExplorarContent() {
  const availableCourses = courses.filter((c) => {
    if (currentUser.plan === "premium") return true
    if (currentUser.plan === "intermediario") return c.plan !== "premium"
    return c.plan === "basico"
  })

  const lockedCourses = courses.filter((c) => {
    if (currentUser.plan === "premium") return false
    if (currentUser.plan === "intermediario") return c.plan === "premium"
    return c.plan !== "basico"
  })

  return `
        <div>
            <h3 style="margin-bottom: 1.5rem;">Cursos Disponíveis no seu Plano</h3>
            <div class="courses-grid">
                ${availableCourses
                  .map(
                    (course) => `
                    <div class="course-card">
                        <div class="course-image">${course.icon}</div>
                        <div class="course-content">
                            <span class="course-category">${course.category}</span>
                            <h3 class="course-title">${course.title}</h3>
                            <p class="course-description">${course.description}</p>
                            <div class="course-footer">
                                <span class="course-level">📊 ${course.level}</span>
                                <span class="course-duration">⏱️ ${course.duration}</span>
                            </div>
                            <button style="width: 100%; margin-top: 1rem; padding: 0.8rem; background: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                                Iniciar Curso
                            </button>
                        </div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
            
            ${
              lockedCourses.length > 0
                ? `
                <h3 style="margin: 3rem 0 1.5rem;">Cursos Bloqueados - Faça Upgrade</h3>
                <div class="courses-grid">
                    ${lockedCourses
                      .map(
                        (course) => `
                        <div class="course-card" style="opacity: 0.6; position: relative;">
                            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 3rem; z-index: 10;">🔒</div>
                            <div class="course-image">${course.icon}</div>
                            <div class="course-content">
                                <span class="course-category">${course.category}</span>
                                <h3 class="course-title">${course.title}</h3>
                                <p class="course-description">${course.description}</p>
                                <div class="course-footer">
                                    <span class="course-level">📊 ${course.level}</span>
                                    <span class="course-duration">⏱️ ${course.duration}</span>
                                </div>
                                <button onclick="alert('Faça upgrade do seu plano para acessar este curso!')" style="width: 100%; margin-top: 1rem; padding: 0.8rem; background: var(--gray); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                                    Fazer Upgrade
                                </button>
                            </div>
                        </div>
                    `,
                      )
                      .join("")}
                </div>
            `
                : ""
            }
        </div>
    `
}

function getCertificadosContent() {
  return `
        <div style="background: white; padding: 3rem; border-radius: 12px; box-shadow: var(--shadow); text-align: center;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">🏆</div>
            <h3 style="margin-bottom: 1rem;">Nenhum certificado ainda</h3>
            <p style="color: var(--gray);">Complete cursos para ganhar certificados reconhecidos pelo mercado!</p>
        </div>
    `
}

function getPerfilContent() {
  return `
        <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: var(--shadow);">
            <h3 style="margin-bottom: 2rem;">Informações do Perfil</h3>
            <div style="display: grid; gap: 1.5rem;">
                <div>
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Nome</label>
                    <input type="text" value="${currentUser.name}" style="width: 100%; padding: 0.8rem; border: 2px solid var(--light-gray); border-radius: 8px;">
                </div>
                <div>
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Email</label>
                    <input type="email" value="${currentUser.email}" style="width: 100%; padding: 0.8rem; border: 2px solid var(--light-gray); border-radius: 8px;">
                </div>
                <div>
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Plano Atual</label>
                    <div style="padding: 1rem; background: var(--light-gray); border-radius: 8px; font-weight: 600; color: var(--primary-color);">
                        ${currentUser.plan.charAt(0).toUpperCase() + currentUser.plan.slice(1)}
                    </div>
                </div>
                <button style="padding: 1rem; background: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                    Salvar Alterações
                </button>
            </div>
        </div>
    `
}

// Logout
function logout() {
  currentUser = null
  userPlan = null

  document.getElementById("dashboard").style.display = "none"
  document.querySelector(".navbar").style.display = "block"
  document.querySelector(".hero").style.display = "block"
  document.querySelector(".courses-section").style.display = "block"
  document.querySelector(".plans-section").style.display = "block"
  document.querySelector(".about-section").style.display = "block"
  document.querySelector(".footer").style.display = "block"

  window.scrollTo(0, 0)
}

// View course
function viewCourse(courseId) {
  const course = courses.find((c) => c.id === courseId)
  alert(`Curso: ${course.title}\n\nFaça login para acessar este curso!`)
  showLogin()
}

// Smooth scroll
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    })
  })
}

function scrollToPlanos() {
  document.getElementById("planos").scrollIntoView({ behavior: "smooth" })
}
