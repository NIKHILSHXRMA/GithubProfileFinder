let btn = document.querySelector('.btn')
let input = document.querySelector('.inp')
let card = document.querySelector('.card')

btn.addEventListener('click',()=>{
    let username = input.value.trim()
    if(username.length>0){
    userData(username).then((data)=>{
        dataDisplay(data)
    })
    }else{
        alert("Wrong UserName")
    }
})

function dataDisplay(details){
    console.log(details)
    let data = `<!-- Avatar -->
      <div class="flex-shrink-0">
        <img 
          src="${details.avatar_url}" 
          alt="avatar" 
          class="w-32 h-32 rounded-full border-4 border-blue-500"
        >
      </div>

      <!-- Info -->
      <div class="flex-1 text-center md:text-left">
      <h2 class="text-2xl font-bold">${details.name || "No Name"}</h2>
        <h2 class="text-2xl font-bold"></h2>
        <p class="text-gray-400">@${details.login}</p>

        <p class="mt-4 text-gray-300">
          ${details.bio ? details.bio : "N/A"}.
        </p>

        <!-- Stats -->
        <div class="flex justify-center md:justify-start gap-6 mt-6">
          <div class="text-center">
            <p class="text-xl font-bold">${details.public_repos}</p>
            <p class="text-gray-400 text-sm">Repos</p>
          </div>
          <div class="text-center">
            <p class="text-xl font-bold">${details.followers}</p>
            <p class="text-gray-400 text-sm">Followers</p>
          </div>
          <div class="text-center">
            <p class="text-xl font-bold">${details.following}</p>
            <p class="text-gray-400 text-sm">Following</p>
          </div>
        </div>

        <!-- Button -->
        <a href="#" target="_blank">
          <button class="mt-6 bg-white text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">
            View Profile
          </button>
        </a>
      </div>
    </div>`

    card.innerHTML = data
}

function userData(username){
    return fetch(`https://api.github.com/users/${username}`).then((raw)=>{
        if(!raw.ok) throw new Error("User Not Found...")
            return raw.json()
    })
}

function userRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos?sort=update`).then((raw)=>{
        if(!raw.ok) throw new Error("Failed to Fetch...")
            return raw.json()
    })
}
userData("NIKHILSHXRMA").then((data)=>{
    console.log(data)
})

userRepos("NIKHILSHXRMA").then((data)=>{
    console.log(data)
})

