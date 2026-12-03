// user.js code goes in here
const postListEl = document.querySelector(".post-list")

 async function ChangeClick(event){
    const id = event.target.value
    const posts = await fetch (`https://jsonplaceholder.typicode.com/posts?userId=${id}`) 
    const postData = await posts.json()
    // console.log(postData)
   postListEl.innerHTML = postData.map(post => ` <div class="post">
      <div class="post__title">
        ${post.title}
      </div>
      <p class="post__body">
        ${post.body} 
      </p>
    </div>`).join("")
}




async function main(){
    const id = (localStorage.getItem("id"))
    const posts = await fetch (`https://jsonplaceholder.typicode.com/posts?userId=${id}`) 
    const postData = await posts.json()
    // console.log(postData)
   postListEl.innerHTML = postData.map(post => ` <div class="post">
      <div class="post__title">
        ${post.title}
      </div>
      <p class="post__body">
        ${post.body} 
      </p>
    </div>`).join("")
}
main()

