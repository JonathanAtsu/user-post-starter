// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"

const userList = document.querySelector(".user-list")
async function main() {
    const users = await fetch("https://jsonplaceholder.typicode.com/users")
    const usersData = await users.json()
    userList.innerHTML = usersData.map ((user) => userHTML(user)).join("")
}
main()
function showPost(id){
   localStorage.setItem("id" , id)
     window.location.href =   `${window.location.origin}/user-post-starter/user%20(2).html`
    console.log (window.location)
}

function userHTML(user){
    return `
    <div class="user-card">
        <div class="user-card__container" onClick="showPost(${user.id})">
            <h3>${user.name}</h4>
            <p><b>Email:</b>${user.email}{</p>
            <p><b>Phone:</b> ${user.phone}</p>
            <p><b>Website:</b> <a href="https://${user.website}" target="_blank">${user.website}</a></p>
        </div>
    </div>
    `
}


