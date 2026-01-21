const inputSearch = document.getElementById('input-search');
const btnSearch = document.getElementById('btn-search');

btnSearch.addEventListener('click', () => {
    const searchTerm = inputSearch.value;
    if (searchTerm) {
        console.log('O valor digitado é: ', searchTerm); // Aqui você pode adicionar a lógica para usar o valor do input

    } else{
        alert('Por favor, digite um nome de usuário do GitHub.');
    }


});