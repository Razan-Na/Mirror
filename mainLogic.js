let baseUrl = 'https://tarmeezacademy.com/api/v1';

// Authentication
 function loginBtn() {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    loaderOn();
    axios.post(`${baseUrl}/login`, {
      username: username,
      password: password
    })
      .then(function (response) {
        console.log(response.data);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
bootstrap.Modal.getInstance(document.getElementById('login-modal')).hide();
        userUI();
        showAlert('Login successful');
        removeAlert();
      })
      .catch(function (error) {
        console.log(error);
      }).finally(function () {
        loaderOff();
      })
  }
  function logoutBtn() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
      
    userUI();
    showAlert('Logout successful');
    removeAlert();
  }
  function registerBtn() {
    let username = document.getElementById('register-username').value;
    let password = document.getElementById('register-password').value;
    let name = document.getElementById('register-name').value;
    let profileImage = document.getElementById('add-profile-pic').files[0];
    console.log(username, password, name);
    let formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    formData.append('name', name);
    formData.append('image', profileImage);
     let config = {
    headers: {
      'Content-Type': 'multipart/form-data',
      }
    };
    loaderOn();
    axios.post(`${baseUrl}/register`, formData,config)
      .then(function (response) {
        console.log(response.data);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('profileImage', response.data.user.profile_image);
        bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
        userUI();
        showAlert('Register successful');
        removeAlert();
      })
      .catch(function (error) {
        console.log(error);
        bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
        showAlert(error.response.data.message, 'danger');
        removeAlert();
      }).finally(function () {
        loaderOff();
      })
  }
    // User Interface
  function userUI() {
    let token = localStorage.getItem('token');
    let userName = document.getElementById('userName');
    let userImage = document.getElementById('userImage');
    if (token) {
      document.getElementById('login-btn').style.display = 'none';
      document.getElementById('register-btn').style.display = 'none';
      document.getElementById('logout-btn').style.display = 'block';
        if(document.getElementById('add-post-btn')!=null){
        document.getElementById('add-post-btn').style.display = 'flex';
      }
      userName.innerHTML = JSON.parse(localStorage.getItem('user')).username;
      userImage.innerHTML = `<img src=${JSON.parse(localStorage.getItem('user')).profile_image} class="rounded-circle" style="width: 30px;height: 30px;">`;
      userName.style.display = 'block';
      userImage.style.display = 'block';
    } else {
      document.getElementById('login-btn').style.display = 'block';
      document.getElementById('register-btn').style.display = 'block';
      document.getElementById('logout-btn').style.display = 'none';
      if(document.getElementById('add-post-btn')!=null){
        document.getElementById('add-post-btn').style.display = 'none';
      }
      userName.style.display = 'none';
      userImage.style.display = 'none';
    }
  }
  function showAlert(msg, type = 'success') {
    const alertPlaceholder = document.getElementById('liveAlertPlaceholder')
    const appendAlert = (message, type) => {
      const wrapper = document.createElement('div')
      wrapper.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible" role="alert">`,
        `   <div>${message}</div>`,
        '</div>'
      ].join('')

      alertPlaceholder.append(wrapper)
    }
    appendAlert(msg, type)
    alertPlaceholder.style.zIndex = '1050';
    alertPlaceholder.style.position = 'fixed';
    alertPlaceholder.style.bottom = '0px';
    alertPlaceholder.style.right = '0px';
  }
  function removeAlert() {
    setTimeout(() => {
      const alertPlaceholder = document.getElementById('liveAlertPlaceholder')
      alertPlaceholder.innerHTML = '';
    }, 2000)
  }
  //update post
 function editPostClicked(postObject){
    
 let post = JSON.parse(decodeURIComponent(postObject));
 document.getElementById('post-id-input').value = post.id;
  document.getElementById('postModalTitle').innerHTML = 'Edit Post';
document.getElementById('post-title').value = post.title;
document.getElementById('post-body').value = post.body;
// document.getElementById('add-image').value = post.image;
   const editPostModal = new bootstrap.Modal(document.getElementById("addPostModal"));
   editPostModal.toggle();

  }
  
  //==update post==//
  //   delete Post
function deletePostClicked(postId){
    document.getElementById('delete-post-id-input').value = postId;
     const deletePostModal = new bootstrap.Modal(document.getElementById("deletePostModal"));
   deletePostModal.toggle();
}
function deletePost(){
    let postId = document.getElementById('delete-post-id-input').value;
    let token = localStorage.getItem('token');
    let config = {
        headers: {
            'Authorization': 'Bearer ' + token,
        }
    };
    loaderOn();
    axios.delete(`${baseUrl}/posts/${postId}`, config)
        .then(function (response) {
            console.log(response.data);
            bootstrap.Modal.getInstance(document.getElementById('deletePostModal')).hide();
            getAllPosts();
            userUI();
            showAlert('Post deleted successfully');
            removeAlert();
        })
        .catch(function (error) {
            console.log(error);
            showAlert(error.response.data.message, 'danger');
            removeAlert();
        }).finally(function () {
            loaderOff();
        })
}
//==delete Post==//
  //create POst btn
  function createPostBtnClicked(){
    document.getElementById('post-id-input').value = '';
    document.getElementById('postModalTitle').innerHTML = 'Add New Post';
    document.getElementById('post-title').value = '';
    document.getElementById('post-body').value = '';
    document.getElementById('add-image').value = '';
    const addPostModal = new bootstrap.Modal(document.getElementById("addPostModal"));
    addPostModal.toggle();
  }
  //==create POst btn==//
    //show Post
  function postClicked(postId) {
    localStorage.setItem('showpostId', postId);
    window.location.href = 'postDetails.html';
  }
  //==show Post==//
  //create or update post request
function createPostBtn() {
  let postId = document.getElementById('post-id-input').value;
  let iscreatePost = postId == '' || postId == null;
  let postTitel = document.getElementById('post-title').value;
  let postBody = document.getElementById('post-body').value;
  let postImage = document.getElementById('add-image').files[0];
  let token = localStorage.getItem('token');
  console.log(postTitel, postBody, postImage);
  let config = {
    headers: {
      'Authorization': 'Bearer ' + token,
      'Content-Type': 'multipart/form-data',
    }
  };
  let url;
  let formData = new FormData();
  formData.append('title', postTitel);
  formData.append('body', postBody);
  formData.append('image', postImage);
  if (iscreatePost) {
    url = `${baseUrl}/posts`;

  } else {
    url = `${baseUrl}/posts/${postId}`;
    formData.append('_method', 'PUT');
  }
  loaderOn();
  axios.post(url, formData, config)
    .then(function (response) {
      console.log(response.data);
      bootstrap.Modal.getInstance(document.getElementById('addPostModal')).hide();
      getAllPosts();
      userUI();
      showAlert('Post created successfully');
      removeAlert();
    })
    .catch(function (error) {
      console.log(error);
      showAlert(error.response.data.message, 'danger');
      removeAlert();
    }).finally(function () {
      loaderOff();
    })
}
 function userPostHeaderClicked(id){
    window.location = `Profile.html?userId=${id}`;
  }
function profileClicked(){
  if(localStorage.getItem('user')){
    const user = JSON.parse(localStorage.getItem('user'));
        window.location = `Profile.html?userId=${user.id}`;
    }

}
function loaderOn(){
  document.getElementById('loader').style.display = 'block';
}
function loaderOff(){
  document.getElementById('loader').style.display = 'none';
}


