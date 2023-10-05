class PageMapper {
    constructor() {
        this.pagesMap = new Map();
        this.defaultParentPage = "https://restartus.org/logged/";
        this.jobSearchParentPage = "https://restartus.org/job-search/";
        this.coursesParentPage = "https://restartus.org/testes/";

        this.setupMappings();
    }

    setupMappings() {
        this.addMapping("https://restartus.org/convites/", this.defaultParentPage);
        this.addMapping("https://streaming.restartus.org/", this.defaultParentPage);
        this.addMapping("https://restartus.org/mentorias/", this.defaultParentPage);
        this.addMapping("https://restartus.org/menu-coin/", this.defaultParentPage);
        this.addMapping("https://restartus.org/ganhar-moedas/", "https://restartus.org/menu-coin/");
        this.addMapping("https://restartus.org/historico-de-moedas/", "https://restartus.org/menu-coin/");
        this.addMapping("https://restartus.org/historico-de-moedas/", "https://restartus.org/menu-coin/");
        this.addMapping("https://restartus.org/menu-certificados/", "https://restartus.org/menu-coin/");
        this.addMapping("https://restartus.org/", this.defaultParentPage);
        this.addMapping("https://restartus.org/menu-certificados/", this.defaultParentPage);
        this.addMapping("https://restartus.org/certificados/", "https://restartus.org/menu-certificados/");
        this.addMapping("https://restartus.org/testes/", "https://restartus.org/menu-certificados/");
        this.addMapping("https://restartus.org/menu-profile/", this.defaultParentPage);
        this.addMapping("https://restartus.org/perfil/", "https://restartus.org/menu-profile/");
        this.addMapping("https://restartus.org/informacoes-pessoais/", "https://restartus.org/menu-profile/");
        this.addMapping("https://restartus.org/atualizar-senha/", "https://restartus.org/menu-profile/");
        this.addMapping("https://restartus.org/course/**/", "https://restartus.org/testes/");
        this.addMapping("https://restartus.org/quizzes/**/", "https://restartus.org/testes/");
        this.addMapping("https://restartus.org/job-search/**/", this.jobSearchParentPage);
        this.addMapping("https://restartus.org/certificate-verification/**/", "https://restartus.org/certificados/");
        this.addMapping("https://restartus.org/job-search/dashboard.php", "https://restartus.org/job-search/");
        this.addMapping("https://restartus.org/job-search/history.php", "https://restartus.org/job-search/");
        this.addMapping("https://restartus.org/job-search/saved.php", "https://restartus.org/job-search/");
        this.addMapping("https://restartus.org/job-search/index.php", this.defaultParentPage);
        
    }

    addMapping(childPage, parentPage) {
        this.pagesMap.set(childPage, parentPage);

        if (childPage.includes("**")) {
            const regexPattern = new RegExp(childPage.replace(/\*\*/g, "(.+)"));
            this.pagesMap.set(regexPattern, parentPage);
        }
    }

    getParentPage(currentPage) {
        for (const [childPage, parentPage] of this.pagesMap.entries()) {
            if (childPage instanceof RegExp && childPage.test(currentPage)) {
                return parentPage;
            } else if (currentPage === childPage) {
                return parentPage;
            }
        }
        return null;
    }
}

const pageMapper = new PageMapper();

function getJobSearchParentPage(currentPage) {
    if (currentPage.startsWith("https://restartus.org/job-search/index.php?p=")) {
        const numeroPagina = currentPage.match(/p=(\d+)/);
        if (numeroPagina) {
            const numeroPaginaInt = parseInt(numeroPagina[1]);
            if (numeroPaginaInt > 1) {
                return `https://restartus.org/job-search/index.php?p=${numeroPaginaInt - 1}`;
            } else {
                return "https://restartus.org/job-search/";
            }
        }
    }
    return null;
}

function handleSpecialCases(currentPage) {
    if (currentPage.startsWith("https://restartus.org/cv-tools/")) {
        if (currentPage === "https://restartus.org/cv-tools/") {
            return "https://restartus.org/logged/";
        } else if (currentPage === "https://restartus.org/cv-tools/add-step1.php") {
            return "https://restartus.org/cv-tools/";
        } else if (currentPage.startsWith("https://restartus.org/cv-tools/add-step2.php")) {
            return "https://restartus.org/cv-tools/add-step1.php";
        } else if (currentPage.startsWith("https://restartus.org/cv-dashboard/")) {
            return "https://restartus.org/cv-tools/";
        } else if (currentPage.startsWith("https://restartus.org/saved/")) {
            return "https://restartus.org/cv-tools/";
        }
    } else if (currentPage.includes("/job-search/")) {
        if (currentPage.endsWith("index.php")) {
            return this.defaultParentPage;
        } else {
            const url = new URL(currentPage);
            const parametroP = url.searchParams.get("p");
            if (parametroP && parametroP > 1) {
                // Se o parâmetro "p" for maior que 1, voltar ao número anterior
                url.searchParams.set("p", parametroP - 1);
                return url.toString();
            } else {
                return this.jobSearchParentPage;
            }
        }
    }
    return null;
}

function verificarEExibirPaginaPai() {

    const paginaAtual = window.location.href;
    const paginaPai = pageMapper.getParentPage(paginaAtual) ||
        handleSpecialCases(paginaAtual) ||
        getJobSearchParentPage(paginaAtual);

    if (paginaPai) {
        console.log('Página Pai:', paginaPai);
        try {
            const navLink = document.querySelector("body > nav > div > a");
            if (navLink) {
                navLink.href = paginaPai;
            }

            const hamburgerPanelIcon = document.querySelector("body div.jet-hamburger-panel__toggle > div > span.jet-hamburger-panel__icon.icon-normal.jet-blocks-icon");
            if (hamburgerPanelIcon) {
                hamburgerPanelIcon.innerHTML = '<i class="fa fa-arrow-left" aria-hidden="true" style="color: #fff; cursor: pointer;"></i>';
            }


            if(document.querySelector("body > nav > div > a.navbar-brand.m-auto")?.href === 'https://restartus.org/') {
                document.querySelector("body > nav > div > a.navbar-brand.m-auto").href = '/logged';
            }


            const elementorElement = document.querySelector(".elementor-element-bb34fd3");
            if (elementorElement) {
                elementorElement.onclick = (event) => {
                    event.stopPropagation();
                    window.open(paginaPai, '_self');
                }
            }

            const jetHamburgerPanelIcon = document.querySelector("body span.jet-hamburger-panel__icon.icon-active.jet-blocks-icon");
            if (jetHamburgerPanelIcon) {
                jetHamburgerPanelIcon.remove();
            }

            const jetHamburgerPanelSpan = document.querySelector("body div.jet-hamburger-panel__toggle > div > span");
            if (jetHamburgerPanelSpan) {
                jetHamburgerPanelSpan.style = "display: unset!important;";
            }

            const navbarTogglerLink = document.querySelector("body > nav > div > a.navbar-toggler.p-0.border-0.btn.btn-sm");
            if (navbarTogglerLink) {
                navbarTogglerLink.href = paginaPai;
            }

            const jetHamburgerPanelInstance = document.querySelector("body .jet-hamburger-panel__instance");
            if (jetHamburgerPanelInstance) {
                jetHamburgerPanelInstance.style.visibility = "hidden";
                // You can add more operations here if needed
            }

            const mainDivLinks = document.querySelectorAll("body > main > div:nth-child(2) > div > div.row > div a");
            if (mainDivLinks.length > 0 && mainDivLinks[0].innerText.toLowerCase().includes('anterior')) {
                navbarTogglerLink.href = mainDivLinks[0].href;
            }
        } catch (error) { }

        try {
            // document.querySelector(".jet-hamburger-panel.open-state .jet-hamburger-panel__icon.icon-active").innerHTML = '<i class="fa fa-arrow-left" aria-hidden="true" style=" color: #fff; cursor: pointer; "></i>';
            document.querySelector("body .jet-hamburger-panel__inner").style.visibility = 'hidden';
        } catch (error) { }
    } else {
        console.log('Não foi encontrado um mapeamento para a página atual.');
    }
}

verificarEExibirPaginaPai();