export async function fetchGithubUser(userName) {
    const response = await fetch(`https://api.github.com/users/${userName}`);
    if (!response.ok) {
        throw new Error('Erro ao buscar usuário');
    }
    return await response.json();
}