const inputSearch = document.getElementById('input-search');   // ->Seleciona o input de busca pelo ID
const btnSearch = document.getElementById('btn-search');  // -> Seleciona o botão de busca pelo ID
const profileResults = document.querySelector('.profile-results'); // -> Seleciona a div onde os resultados do perfil serão exibidos

const baseURL = 'https://api.github.com';

btnSearch.addEventListener('click', async () => {
    const userName = inputSearch.value; // -> Obtém o valor do input de busca do usuário

    if (userName) {
        profileResults.innerHTML = '<p class="loading">Carregando ...</P>';  // -> Mostra mensagem de carregamento enquanto busca os dados


        try {
            // Aqui você pode adicionar a lógica para usar o valor do input
            const response = await fetch(`${baseURL}/users/${userName}`);  // Faz a requisição para a API do GitHub

            if (!response.ok) {
                alert('Usuário não encontrado. Por favor, verifique o nome de usuário e tente novamente.');
                profileResults.innerHTML = '';
                return;
            }

            const userData = await response.json();
            console.log(userData); //Apenas para verificar se os dados foram obtidos corretamente

            profileResults.innerHTML = `  
               <div class="profile-card">
                    <img src="${userData.avatar_url}" alt="Avatar de ${userData.name}" class="profile-info">
                    <div class= "profile-info">
                        <h2>${userData.name}</h2>
                        <p>${userData.bio || 'Não possui bio cadastrada. '}                
                    </div>`; // ->  Insere os dados do usuário na página




        } catch(error) {
            console.error('Erro ao buscar o usuário: ', error);
            alert('Ocorreu um erro ao buscar o usuário. Por favor, tente novamente mais tarde.');
            profileResults.innerHTML = '';
        }
    } else {
        alert('Por favor, digite um nome de usuário do GitHub.');
        profileResults.innerHTML = '';
    }

});