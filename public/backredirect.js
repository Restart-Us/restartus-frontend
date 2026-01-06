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
    this.addMapping(
      "https://restartus.org/ganhar-moedas/",
      "https://restartus.org/menu-coin/"
    );
    this.addMapping(
      "https://restartus.org/historico-de-moedas/",
      "https://restartus.org/menu-coin/"
    );
    this.addMapping(
      "https://restartus.org/historico-de-moedas/",
      "https://restartus.org/menu-coin/"
    );
    this.addMapping(
      "https://restartus.org/menu-certificados/",
      "https://restartus.org/menu-coin/"
    );
    this.addMapping("https://restartus.org/", this.defaultParentPage);
    this.addMapping(
      "https://restartus.org/menu-certificados/",
      this.defaultParentPage
    );
    this.addMapping(
      "https://restartus.org/certificados/",
      "https://restartus.org/menu-certificados/"
    );
    this.addMapping(
      "https://restartus.org/testes/",
      "https://restartus.org/menu-certificados/"
    );
    this.addMapping(
      "https://restartus.org/menu-profile/",
      this.defaultParentPage
    );
    this.addMapping(
      "https://restartus.org/perfil/",
      "https://restartus.org/menu-profile/"
    );
    this.addMapping(
      "https://restartus.org/informacoes-pessoais/",
      "https://restartus.org/menu-profile/"
    );
    this.addMapping(
      "https://restartus.org/atualizar-senha/",
      "https://restartus.org/menu-profile/"
    );
    this.addMapping(
      "https://restartus.org/course/**/",
      "https://restartus.org/testes/"
    );
    this.addMapping(
      "https://restartus.org/quizzes/**/",
      "https://restartus.org/testes/"
    );
    this.addMapping(
      "https://restartus.org/job-search/**/",
      this.jobSearchParentPage
    );
    this.addMapping(
      "https://restartus.org/shop/",
      "https://restartus.org/logged/"
    );
    this.addMapping(
      "https://restartus.org/certificate-verification/**/",
      "https://restartus.org/certificados/"
    );
    this.addMapping(
      "https://restartus.org/job-search/dashboard.php",
      "https://restartus.org/job-search/"
    );
    this.addMapping(
      "https://restartus.org/job-search/history.php",
      "https://restartus.org/job-search/"
    );
    this.addMapping(
      "https://restartus.org/job-search/saved.php",
      "https://restartus.org/job-search/"
    );
    this.addMapping(
      "https://restartus.org/job-search/index.php",
      this.defaultParentPage
    );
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
        return `https://restartus.org/job-search/index.php?p=${
          numeroPaginaInt - 1
        }`;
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
    } else if (
      currentPage.startsWith("https://restartus.org/cv-tools/add-step2.php")
    ) {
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
  const paginaPai =
    pageMapper.getParentPage(paginaAtual) ||
    handleSpecialCases(paginaAtual) ||
    getJobSearchParentPage(paginaAtual);

  if (paginaPai) {
    // console.log('Página Pai:', paginaPai);
    try {
      const navLink = document.querySelector("body > nav > div > a");
      if (navLink) {
        navLink.href = paginaPai;
      }

      const hamburgerPanelIcon = document.querySelector(
        "body div.jet-hamburger-panel__toggle > div > span.jet-hamburger-panel__icon.icon-normal.jet-blocks-icon"
      );
      if (hamburgerPanelIcon) {
        hamburgerPanelIcon.innerHTML =
          '<i class="fa fa-arrow-left" aria-hidden="true" style="color: #fff; cursor: pointer;"></i>';
      }

      if (
        document.querySelector("body > nav > div > a.navbar-brand.m-auto")
          ?.href === "https://restartus.org/"
      ) {
        document.querySelector(
          "body > nav > div > a.navbar-brand.m-auto"
        ).href = "/logged";
      }

      const elementorElement = document.querySelector(
        ".elementor-element-275ff50"
      );
      if (elementorElement) {
        elementorElement.onclick = (event) => {
          event.stopPropagation();
          window.open(paginaPai, "_self");
        };
      }

      const jetHamburgerPanelIcon = document.querySelector(
        "body span.jet-hamburger-panel__icon.icon-active.jet-blocks-icon"
      );
      if (jetHamburgerPanelIcon) {
        jetHamburgerPanelIcon.remove();
      }

      const jetHamburgerPanelSpan = document.querySelector(
        "body div.jet-hamburger-panel__toggle > div > span"
      );
      if (jetHamburgerPanelSpan) {
        jetHamburgerPanelSpan.style = "display: unset!important;";
      }

      const navbarTogglerLink = document.querySelector(
        "body > nav > div > a.navbar-toggler.p-0.border-0.btn.btn-sm"
      );
      if (navbarTogglerLink) {
        navbarTogglerLink.href = paginaPai;
      }

      const jetHamburgerPanelInstance = document.querySelector(
        "body .jet-hamburger-panel__instance"
      );
      if (jetHamburgerPanelInstance) {
        jetHamburgerPanelInstance.style.visibility = "hidden";
        // You can add more operations here if needed
      }

      const mainDivLinks = document.querySelectorAll(
        "body > main > div:nth-child(2) > div > div.row > div a"
      );
      if (
        mainDivLinks.length > 0 &&
        mainDivLinks[0].innerText.toLowerCase().includes("anterior")
      ) {
        navbarTogglerLink.href = mainDivLinks[0].href;
      }
    } catch (error) {}

    try {
      // document.querySelector(".jet-hamburger-panel.open-state .jet-hamburger-panel__icon.icon-active").innerHTML = '<i class="fa fa-arrow-left" aria-hidden="true" style=" color: #fff; cursor: pointer; "></i>';
      document.querySelector(
        "body .jet-hamburger-panel__inner"
      ).style.visibility = "hidden";
    } catch (error) {}
  } else {
    console.log("Não foi encontrado um mapeamento para a página atual.");
  }
}

verificarEExibirPaginaPai();

if (
  window.location.href.includes("https://restartus.org/job-search/index.php") ||
  window.location.href === "https://restartus.org/job-search" ||
  window.location.href === "https://restartus.org/logged/"
) {
  // Selecione o formulário
  let formElement = document.querySelector("form");
  let formElementDiv = document.querySelector("body > div.elementor.elementor-21 > div.elementor-element.elementor-element-8af1057.e-flex.e-con-boxed.e-con.e-parent > div")

  const historySuggestDiv = document.createElement("div");
  if (formElementDiv) {
    formElementDiv.insertAdjacentElement("beforebegin", historySuggestDiv);
  } else {
    formElementDiv = null;
  }

  if (formElement) {
    formElement.insertAdjacentElement("beforebegin", historySuggestDiv);
  }

  //historySuggestDiv.classList.add('history-suggest');

  // Defina o HTML do novo elemento
  historySuggestDiv.innerHTML = `
    <style>
       ${
         formElementDiv
           ? `.history-suggest {
            margin-top: 6px;
            margin-top: 6px;
            position: fixed;
            z-index: 999;
            max-width: 700px;
            width: 90%;
            margin-left: -35px;
        }`
           : ` .history-suggest {
                margin-top: 6px;
            }

          
        `
       }

        .history-suggest ul {
            list-style: none;
            padding: 0;
            margin: 0;
            border: 2px solid #d0cece;
            border-radius: 8px;
            background: #ffffff;
        }

        ${
          formElementDiv
            ? ``
            : ` 
                @media (max-width: 990px) {
                    .history-suggest {
                        min-height: 150px;
                        margin-top: -142px;
                    }
                    .history-suggest ul {
                        position: relative;
                        margin-bottom: 80px;
                    }
                }
            `
        }


        .history-suggest ul li {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            padding: 12px 8px;
            align-items: center;
            cursor: pointer;
        }

        .history-suggest ul li a {}

        .history-suggest ul li div {
            display: flex;
            align-items: center;
        }

        .history-suggest ul li div span {}

        .history-suggest ul li div p {
            margin: 0;
            padding: 0 8px;
            font-weight: bold;
            font-size: 16px;
            line-height: 22px;
        }

        .history-suggest ul li button {
            background: unset;
            border: unset;
            font-size: 12px;
            color: #a1a1a1;
            font-weight: 500;
            padding: 8px 8px;
            border-radius: 28px;
            visibility: visible;
            display: flex;
        }

         .history-suggest ul li button:hover {
            background: #e6e6e6;
        }

        .history-suggest ul li:hover button {
            display: block;
        }

        .history-suggest ul li:hover {
            background: #f6f6f6;
        }

        .history-suggest ul li:hover button {
            visibility: visible;
            display: flex;
        }
    </style>

    <div class="history-suggest">
       <ul></ul>
    </div>
`;

  formElement.insertAdjacentElement("afterend", historySuggestDiv);

  document.querySelector(".history-suggest ul").style.display = "none";
  // Função para adicionar uma nova entrada ao histórico
  function addToSearchHistory(search, url) {
    const histories = getSearchHistory();
    const history = {
      search,
      url,
      timestamp: new Date().toISOString(),
    };
    histories.push(history);
    window.localStorage.setItem("history-search", JSON.stringify(histories));
  }

  // Função para recuperar o histórico de pesquisas
  function getSearchHistory() {
    const historiesSaved = window.localStorage.getItem("history-search");
    return JSON.parse(historiesSaved) || [];
  }

  // Função para listar as últimas 5 pesquisas
  function listLast5Searches() {
    const searchHistory = getSearchHistory();
    const last5Searches = searchHistory.slice(-5); // Pega as últimas 5 pesquisas
    return last5Searches;
  }

  function getSearchSuggestions(input) {
    const searchHistory = getSearchHistory();
    let suggestions = searchHistory
      .filter((history) =>
        history.search.toLowerCase().includes(input.toLowerCase())
      )
      .map((history) => history);

    // Crie um conjunto (Set) para garantir valores únicos
    suggestions = Array.from(new Set(suggestions.map(JSON.stringify))).map(
      JSON.parse
    );

    // Se houver menos de 5 sugestões, preencha com as últimas pesquisas
    const remainingSuggestions = 5 - suggestions.length;
    if (remainingSuggestions > 0) {
      const lastSearches = listLast5Searches();
      const additionalSuggestions = lastSearches
        .filter(
          (search) =>
            !suggestions.some(
              (suggestion) => suggestion.search === search.search
            )
        )
        .slice(0, remainingSuggestions);
      suggestions.push(...additionalSuggestions);
    }

    return suggestions;
  }

  var inputElement = document.querySelector('input[name="q"]');
  if (inputElement) {
    inputElement.setAttribute("autocomplete", "off");
    inputElement.addEventListener("input", listemInput);
    inputElement.addEventListener("focus", function () {
      const listItems = document.querySelectorAll(".history-suggest ul li");

      if (listItems.length === 0) {
        document.querySelector(".history-suggest ul").style.display = "block";
      }
    });

    // Adicione um ouvinte de evento para ocultar a lista quando clicar fora do campo de pesquisa
    document.addEventListener("click", function (event) {
      if (event.target !== inputElement) {
        document.querySelector(".history-suggest ul").style.display = "none";
      }
    });
  }

  var inputElementLogged = document.querySelector("#form-field-search");
  if (inputElementLogged) {
    inputElementLogged.setAttribute("autocomplete", "off");
    inputElementLogged.addEventListener("input", listemInput);
    inputElementLogged.addEventListener("focus", function () {
      const listItems = ulElement.querySelectorAll(".history-suggest ul li");

      if (listItems.length === 0) {
        document.querySelector(".history-suggest ul").style.display = "block";
      }
    });

    // Adicione um ouvinte de evento para ocultar a lista quando clicar fora do campo de pesquisa
    document.addEventListener("click", function (event) {
      if (event.target !== inputElementLogged) {
        document.querySelector(".history-suggest ul").style.display = "none";
      }
    });
  }

  // Verifique se há um valor no parâmetro "q" na URL
  const urlParams = new URLSearchParams(window.location.search);
  const searchTerm = urlParams.get("q");

  if (searchTerm) {
    // Adicione a pesquisa ao histórico apenas se houver um valor em "q"
    addToSearchHistory(searchTerm, window.location.href);
  }

  function listemInput(event) {
    const novoValor = event.target.value;
    //console.log('Valor atual do campo de entrada:', novoValor);

    if (true) {
      // Obtenha sugestões com base no que foi digitado
      const suggestions = getSearchSuggestions(novoValor);
      // console.log('Sugestões atualizadas:', suggestions);
      const ulElement = document.querySelector(".history-suggest ul");
      ulElement.innerHTML = "";

      const uniqueSuggestions = suggestions.filter(
        (value, index, self) =>
          self.findIndex((s) => s.search === value.search) === index
      );

      uniqueSuggestions.map((suggestion) => {
        const item = document.createElement("li");

        const itemContent = `
            <div>
                <span>
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 3.25C7.61719 3.25 3.25 7.61719 3.25 13C3.25 18.3828 7.61719 22.75 13 22.75C18.3828 22.75 22.75 18.3828 22.75 13C22.75 7.61719 18.3828 3.25 13 3.25Z" stroke="#7F7F7F" stroke-width="2" stroke-miterlimit="10"></path>
                        <path d="M13 6.5V13.8125H17.875" stroke="#7F7F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>
                </span>
                <p>${suggestion.search}</p>
            </div>
            <button type="button" class="delete-button" data-url="${suggestion.url}">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18" stroke="#74797D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M6 6L18 18" stroke="#74797D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
            </button>
        `;

        item.innerHTML = itemContent;

        // Adicionar evento de clique para abrir o link
        item.addEventListener("click", function () {
          window.open(suggestion.url, "_self");
        });

        // Adicionar evento de clique para excluir o histórico
        const deleteButton = item.querySelector(".delete-button");
        deleteButton.addEventListener("click", function (e) {
          e.stopPropagation(); // Impedir a propagação do evento de clique para o item
          const urlToDelete = e.target.getAttribute("data-url");
          deleteSearchHistory(urlToDelete);
          item.remove(); // Remover o item da lista
        });

        ulElement.appendChild(item);
      });

      const listItems = ulElement.querySelectorAll(".history-suggest ul li");

      if (listItems.length === 0) {
        ulElement.style.border = "none";
        document.querySelector(".history-suggest ul").style.display = "none";
      } else {
        ulElement.style.border = "2px solid #d0cece";
        document.querySelector(".history-suggest ul").style.display = "block";
      }
    } else {
      document.querySelector(".history-suggest ul").innerHTML = "";
      document.querySelector(".history-suggest ul").style.display = "none";
      const ulElement = document.querySelector(".history-suggest ul");
      if (ulElement) {
        const listItems = ulElement.querySelectorAll(".history-suggest ul li");

        if (listItems.length === 0) {
          ulElement.style.border = "none";
        } else {
          ulElement.style.border = "2px solid #d0cece";
        }
      }
    }
  }

  function deleteSearchHistory(url) {
    const histories = getSearchHistory();
    const updatedHistories = histories.filter((history) => history.url !== url);
    window.localStorage.setItem(
      "history-search",
      JSON.stringify(updatedHistories)
    );
  }
}

if (window.location.href.includes("-restartus.org/mentoriaportugal1")) {
  document.querySelector("#button").onclick = (event) => {
    event.preventDefault();
    const email = document.querySelector("#form-field-email").value;
    sessionStorage.setItem("mentor-way", "ok");
    sessionStorage.setItem("mentor-way-email", email);
    document.querySelector("form[name=formSearch2]").submit();
  };

  if (sessionStorage.getItem("mentor-way") === "ok") {
    const email = sessionStorage.getItem("mentor-way-email");

    const isUserLoggedIn = !!document.querySelector(
      'input[name="form_fields[user_id]"]'
    ).value;

    let url;
    if (isUserLoggedIn) {
      url = `/mentoriaportugal1-detalhes/`;
    } else {
      url = `/restartus-signup.php/?email=${email}&redirect=mentoriaportugal1-detalhes`;
    }
    sessionStorage.removeItem("mentor-way");
    window.location.href = url;
  }
}

if (window.location.href.includes("-restartus.org/mentoriaportugal")) {
    document.querySelector("#button").onclick = (event) => {
      event.preventDefault(); 
      const email = document.querySelector("#form-field-email").value;
      sessionStorage.setItem("mentor-way-market", "ok");
      sessionStorage.setItem("mentor-way-market-email", email);
      document.querySelector("form[name=formSearch1]").submit();
    };
  
    if (sessionStorage.getItem("mentor-way-market") === "ok") {
      const email = sessionStorage.getItem("mentor-way-market-email");
  
      const isUserLoggedIn = !!document.querySelector(
        'input[name="form_fields[user_id]"]'
      ).value;
  
      let url;
      if (isUserLoggedIn) {
        url = `/mentoriaportugal-detalhes/`;
      } else {
        url = `/restartus-signup.php/?email=${email}&redirect=mentoriaportugal-detalhes`;
      }
      sessionStorage.removeItem("mentor-way-market");
      window.location.href = url;
    }
  }
  
