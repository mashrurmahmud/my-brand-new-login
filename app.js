

let isTrue = true;





function register_btn(){
    let left_pannel = document.querySelector('.left_pannel');
    let right_pannel = document.querySelector('.right_pannel');
    right_pannel.classList.add('active')
    left_pannel.classList.add('active')
    if(isTrue){
        left_pannel.innerHTML=`
         <div class="flex items-center h-full px-3 ">
                 <form action="" class="w-full space-y-5">
                 <div>
                    <label for="">Email:</label>
                    <br>
                    <input type="email" class="shadow-lg w-full rounded-full p-3" placeholder="@Email"  >
                 </div>
                  <div>
                    <label for="">Password</label>
                    <br>
                    <input class="shadow-lg w-full rounded-full p-3" type="password" placeholder="Password"  >
                 </div>
                 <button class="login_btn w-full">Register</button>

             </form>
              </div>
         
        `
    }
    right_pannel.innerHTML=`
    <div class=" flex items-center h-full p-3">
            <div class="">
            <h1 class="font-bold text-white text-2xl my-3">Welcome back</h1>
            <button onclick="login_btn()" class="register_btn">Log in</button>

    `
    isTrue=false


     
}


function login_btn(){
    let left_pannel = document.querySelector('.left_pannel');
    let right_pannel = document.querySelector('.right_pannel');
    right_pannel.classList.remove('active')
    if(!isTrue){
        left_pannel.innerHTML=`
        <div class="  ">
            <div class="">
            <h1 class="font-bold text-white text-2xl my-3">Welcome back</h1>
            <button onclick="register_btn()" class="register_btn">Register</button>
        `
        right_pannel.innerHTML=` <div class="flex items-center h-full px-3 ">
                 <form action="" class="w-full space-y-5">
                 <div>
                    <label for="">Email:</label>
                    <br>
                    <input type="email" class="shadow-lg w-full rounded-full p-3" placeholder="@Email"  >
                 </div>
                  <div>
                    <label for="">Password</label>
                    <br>
                    <input class="shadow-lg w-full rounded-full p-3" type="password" placeholder="Password"  >
                 </div>
                 <button class="login_btn w-full">Log in</button>

             </form>
              </div>`
    }
    left_pannel.classList.remove('active');
    isTrue=true
     
}