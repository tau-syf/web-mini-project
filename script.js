const APIURL = 'https://api.github.com/users/';
const form = document.getElementById('form');
const search = document.getElementById('search');
const main = document.getElementById('main');
const loader = document.getElementById('loader');
const errorMsg = document.getElementById('error');

// Get user data
async function getUser(username) {
  // Show loader
  showLoader();
  hideError();
  main.innerHTML = '';

  try {
    const { data } = await axios(APIURL + username);
    createUserCard(data);
    getRepos(username);
  } catch (err) {
    if (err.response && err.response.status == 404) {
      showError();
    }
  } finally {
    hideLoader();
  }
}

// Get user repositories
async function getRepos(username) {
  try {
    const { data } = await axios(APIURL + username + '/repos?sort=updated&per_page=10');
    addReposToCard(data);
  } catch (err) {
    console.error('Error fetching repos:', err);
  }
}

// Create user card
function createUserCard(user) {
  const cardHTML = `
    <div class="card">
      <img src="${user.avatar_url}" alt="${user.name || user.login}" class="avatar" />
      <div class="user-info">
        <h2>${user.name || user.login}</h2>
        ${user.bio ? `<p>${user.bio}</p>` : ''}
        ${user.location ? `<p>📍 ${user.location}</p>` : ''}
        
        <ul>
          <li>
            <strong>${formatNumber(user.followers)}</strong>
            <span>Followers</span>
          </li>
          <li>
            <strong>${formatNumber(user.following)}</strong>
            <span>Following</span>
          </li>
          <li>
            <strong>${formatNumber(user.public_repos)}</strong>
            <span>Repos</span>
          </li>
        </ul>

        <div class="repos-container" id="repos"></div>
        
        <a href="${user.html_url}" target="_blank" class="profile-link">View Full Profile</a>
      </div>
    </div>
  `;

  main.innerHTML = cardHTML;
}

// Add repositories to card
function addReposToCard(repos) {
  const reposEl = document.getElementById('repos');

  if (repos.length > 0) {
    const title = document.createElement('h3');
    title.classList.add('repos-title');
    title.textContent = 'Latest Repositories';
    reposEl.parentElement.insertBefore(title, reposEl);
  }

  repos.slice(0, 10).forEach((repo) => {
    const repoEl = document.createElement('a');
    repoEl.classList.add('repo');
    repoEl.href = repo.html_url;
    repoEl.target = '_blank';
    repoEl.textContent = repo.name;

    reposEl.appendChild(repoEl);
  });
}

// Format large numbers
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num;
}

// Show/hide loader
function showLoader() {
  if (loader) loader.style.display = 'block';
}

function hideLoader() {
  if (loader) loader.style.display = 'none';
}

// Show/hide error
function showError() {
  if (errorMsg) errorMsg.style.display = 'block';
}

function hideError() {
  if (errorMsg) errorMsg.style.display = 'none';
}

// Form submit event
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const user = search.value.trim();

  if (user) {
    getUser(user);
    search.value = '';
  }
});

// Add keyboard shortcut (Ctrl/Cmd + K to focus search)
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    search.focus();
  }
});
