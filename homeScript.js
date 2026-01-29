// infinite scroll // 
let page = 1;
let isLoading = false;
window.addEventListener("scroll", function () {
  if (isLoading) return;
  const endOfPage = window.innerHeight + window.pageYOffset >= document.body.offsetHeight;
  if (endOfPage) {
    isLoading = true;
    getAllPosts(false, page++);

  }
});
// ==infinite scroll== //




getAllPosts();
userUI();
function getAllPosts(reload = true, page = 1) {
  loaderOn();
  axios.get(`${baseUrl}/posts?limit=5&page=${page}`)
    .then(function (response) {
      isLoading = false;
      console.log(response.data.data);
      let posts = response.data.data;
      console.log(posts);
      if (reload) {
        document.getElementById('posts').innerHTML = "";
      }

      for (let post of posts) {

        if (
          !post.author.profile_image ||
          (typeof post.author.profile_image === "object" && Object.keys(post.author.profile_image).length === 0)
        ) {
          post.author.profile_image = "./images/profilepic.jpg";
        }
        // show or hide edit post button
        let currentUser = JSON.parse(localStorage.getItem('user'));
        let isOwner = currentUser && currentUser.id == post.author.id;
        let editPostButton = '';
        if (isOwner) {
          editPostButton = `<div  style="cursor: pointer;margin-left: auto;">
   <a class="nav-link" data-bs-toggle="dropdown" aria-expanded="false" >
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-three-dots-vertical" viewBox="0 0 16 16">
  <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
</svg>
          </a>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" onclick="editPostClicked('${encodeURIComponent(JSON.stringify(post))}')">Edit Post</a></li>
    <li><a class="dropdown-item" data-bs-toggle="modal" onClick="deletePostClicked(${post.id})">Delete Post</a></li>
  </ul>
</div>`;
        }


        let postImage = "";
        if (post.image != null) {
          postImage = post.image;
        }
        let postTitle = "";
        if (post.title != null) {
          postTitle = post.title;
        }
        let postTags = [];
        if (post.tags.length > 0) {
          postTags = post.tags;
        }
        let tags = "";
        for (let i = 0; i < postTags.length; i++) {
          tags += `<button type="button" class="btn btn-secondary btn-sm d-inline ms-2 rounded-pill"
                        style="width: fit-content;">${postTags[i]}</button>`
        }
        let content = `
    <div class="card text-center my-3 shadow rounded border-0" >

      <div class="card-header d-flex align-items-center">
      <div onclick="userPostHeaderClicked(${post.author.id})" style="cursor: pointer;">   <img src=${post.author.profile_image} alt="profilepic" class="rounded-circle"
                    style="width: 50px; height: 50px;">
                <span class="mx-2 fs-5 fw-bold">${post.author.username}</span>
      </div>
             
                                  <!-- edit post button -->
  ${editPostButton}
       </div>
          <!-- ==edit post button== -->
            <div class="card-body p-0" onclick="postClicked(${post.id})" style="cursor: pointer;" >
                <img src=${postImage} class="w-100">
                <div class="text-body-secondary text-start p-2 ">
                    ${post.created_at}
                </div>
                <h4 class="card-title text-start ps-2">${postTitle}</h4>
                <p class="card-text mb-3 text-start ps-2">${post.body}</p>
    
            </div>
            <hr class="mx-3 my-0 opacity-25">
            <div class="card-footer text-start bg-transparent border-0">
                <div class="">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen "
                        viewBox="0 0 16 16">
                        <path
                            d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z" />
                    </svg>
                    <span onclick="postClicked(${post.id})" style="cursor: pointer;">(${post.comments_count}) Comments</span>
                    ${tags}
                </div>
            </div></div>`
        document.getElementById('posts').innerHTML += content;
      }

    })
    .catch(function (error) {
      isLoading = false;
      console.log(error);
    }).finally(function () {
      loaderOff();
    })
}



    function getUserProfile(id){
      loaderOn();
    axios.get(`${baseUrl}/users/${id}`)
    .then(function (response) {
      console.log(response.data.data);
      let user = response.data.data;
      document.getElementById("profileImage").innerHTML = `<img src="${user.profile_image}" alt="profilepic" class="rounded-circle"
                        style="width: 150px; height: 150px;">`;
    document.getElementById("name").innerHTML = user.name;
    document.getElementById("email").innerHTML = user.email;
    document.getElementById("profile-username").innerHTML = user.username;
    document.getElementById("posts-count").innerHTML = user.posts_count;
    document.getElementById("comments-count").innerHTML = user.comments_count;
    })
    .catch(function (error) {
      console.log(error);
    }).finally(function () {
      loaderOff();
    })
    getUserPosts();
    // user´s posts
    function getUserPosts() {
      loaderOn();
    axios.get(`${baseUrl}/users/${id}/posts`)
      .then(function (response) {
        
        console.log(response.data.data);
        let posts = response.data.data;
        console.log(posts);
        document.getElementById('posts').innerHTML = "";
        for (let post of posts) {

          if (
            !post.author.profile_image ||
            (typeof post.author.profile_image === "object" && Object.keys(post.author.profile_image).length === 0)
          ) {
            post.author.profile_image = "./images/profilepic.jpg";
          }
// show or hide edit post button
let currentUser = JSON.parse(localStorage.getItem('user'));
let isOwner = currentUser && currentUser.id == post.author.id;
let editPostButton = '';
if(isOwner){
  editPostButton = `<div  style="cursor: pointer;margin-left: auto;">
   <a class="nav-link" data-bs-toggle="dropdown" aria-expanded="false" >
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-three-dots-vertical" viewBox="0 0 16 16">
  <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
</svg>
          </a>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" onclick="editPostClicked('${encodeURIComponent(JSON.stringify(post))}')">Edit Post</a></li>
    <li><a class="dropdown-item" data-bs-toggle="modal" onClick="deletePostClicked(${post.id})">Delete Post</a></li>
  </ul>
</div>`;
}

          
          let postImage = "";
          if (post.image != null) {
            postImage = post.image;
          }
          let postTitle = "";
          if (post.title != null) {
            postTitle = post.title;
          }
          let postTags = [];
          if (post.tags.length > 0) {
            postTags = post.tags;
          }
           
          let content = `
    <div class="card text-center my-3 shadow rounded border-0" >
      
      <div class="card-header d-flex align-items-center">
                <img src=${post.author.profile_image} alt="profilepic" class="rounded-circle"
                    style="width: 50px; height: 50px;">
                <span class="mx-2 fs-5 fw-bold">${post.author.username}</span>
                                  <!-- edit post button -->
  ${editPostButton}
</div>
          <!-- ==edit post button== -->
            <div class="card-body p-0" onclick="postClicked(${post.id})" style="cursor: pointer;" >
                <img src=${postImage} class="w-100">
                <div class="text-body-secondary text-start p-2 ">
                    ${post.created_at}
                </div>
                <h4 class="card-title text-start ps-2">${postTitle}</h4>
                <p class="card-text mb-3 text-start ps-2">${post.body}</p>
    
            </div>
            <hr class="mx-3 my-0 opacity-25">
            <div class="card-footer text-start bg-transparent border-0">
                <div class="">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen "
                        viewBox="0 0 16 16">
                        <path
                            d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z" />
                    </svg>
                    <span onclick="postClicked(${post.id})" style="cursor: pointer;">(${post.comments_count}) Comments</span>
                    
                </div>
            </div></div>`
          document.getElementById('posts').innerHTML += content;
        }

      })
      .catch(function (error) {
        console.log(error);
      }).finally(function () {
        loaderOff();
      })
  }}
 

