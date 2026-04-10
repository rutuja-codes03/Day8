const postList = document.getElementById("postList");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");
const count = document.getElementById("count");
const searchInput = document.getElementById("search");
const reloadBtn = document.getElementById("reload");

let allPosts = [];

async function fetchPosts() {
    // showLoading(true);
    // hideError();

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        allPosts = data.slice(0, 10); // first 10 posts because api fetches first 100 posts
        displayPosts(allPosts);
    } catch (err) {
        showError("Failed to load data. Please try again.");
    } finally {
        showLoading(false);
    }
}

function displayPosts(posts) {
    postList.innerHTML = ""; //Clears the ul before adding new posts.

    posts.forEach(post => {
        const li = document.createElement("li");
        li.textContent = post.title; //Sets the text of the <li> to the post’s title.
        postList.appendChild(li);
    });

    count.textContent = `Total: ${posts.length}`; //shows how many posts are currently displaying on page
}

function searchPosts() {
    const text = searchInput.value.toLowerCase();

    const filtered = allPosts.filter(p =>
        p.title.toLowerCase().includes(text)
    );

    displayPosts(filtered);
}

function showLoading(show) {
    loading.style.display = show ? "block" : "none";
    // If show is true → display = block
    // If show is false → display = none
}

function showError(msg) {
    errorBox.textContent = msg;
    errorBox.style.display = "block";
}

function hideError() {
    errorBox.style.display = "none";
}

searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchPosts();
    }
});

reloadBtn.addEventListener("click", () => {
    searchInput.value = "";   // ← clears the search box
    fetchPosts();             // ← reloads the data
});
fetchPosts();   // this loads posts automatically when page opens