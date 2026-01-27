import {fetchGithubUser, fetchGithubUserRepos} from './githubApi.js';
import {renderProfile} from './profileView.js';


const inputSearch = document.getElementById('input-search');   // ->Seleciona o input de busca pelo ID
const btnSearch = document.getElementById('btn-search');  // -> Seleciona o botão de busca pelo ID
const profileResults = document.querySelector('.profile-results'); // -> Seleciona a div onde os resultados do perfil serão exibidos

async function getUserProfile() {
    const userName = inputSearch.value; // -> Obtém o valor do input de busca do usuário
    if (!userName) {
        alert('Por favor, digite um nome de usuário do GitHub.');
        profileResults.innerHTML = '';
        return;
    }
        profileResults.innerHTML = '<p class="loading">Carregando ...</P>';  // -> Mostra mensagem de carregamento enquanto busca os dados

        try {
            // Aqui você pode adicionar a lógica para usar o valor do input
            const userData = await fetchGithubUser(userName);
            const userRepos = await fetchGithubUserRepos(userName);
            renderProfile(userData, userRepos, profileResults);
            
        } catch (error) {
            console.error('Erro ao buscar perfil do usuário: ', error);
            alert('Usuario não encontrado. Por favor, verifique o nome de usuário e tente novamente.');
            profileResults.innerHTML = '';
        }
}

btnSearch.addEventListener('click', getUserProfile);

inputSearch.addEventListener('keyup', (event) =>{
    if (event.key === 'Enter') {
        getUserProfile();
    }
});