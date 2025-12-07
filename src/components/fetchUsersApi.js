function fetchUsersApi() {
    console.log('fetch!');
    return fetch( 'https://jsonplaceholder.typicode.com/users' ).then(response => response.json());
}

export default fetchUsersApi;