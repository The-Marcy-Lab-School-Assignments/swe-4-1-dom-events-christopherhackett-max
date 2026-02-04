const playlists = [
  {
    title: 'Chill Vibes',
    image: './img/playlist-chill.jpg',
    description: 'A playlist for chill vibes',
  },
  {
    title: 'Focus',
    image: './img/playlist-focus.jpg',
    description: 'A playlist for focus',
  },
  {
    title: 'Late Night',
    image: './img/playlist-late-night.jpg',
    description: 'A playlist for late night',
  },
  {
    title: 'Love Songs',
    image: './img/playlist-love.jpg',
    description: 'A playlist for love songs',
  },
  {
    title: 'Oldies',
    image: './img/playlist-oldies.jpg',
    description: 'A playlist for oldies',
  },
  {
    title: 'Sad',
    image: './img/playlist-sad.jpg',
    description: 'A playlist for sad songs',
  },
];

// Add your code here...

const playlistGrid = document.querySelector('#playlists-grid')

playlists.forEach(playlist => {
  const cardLi = document.createElement('li')
  const playlistImage = document.createElement('img')
  const playlistTitle = document.createElement('p')
  cardLi.dataset.add(playlist.title)
  cardLi.classList.add('playlist-card')
  playlistImage.src = playlist.image
  playlistImage.alt = playlist.description
  playlistTitle.textContent = playlist.title
  cardLi.append(playlistImage, playlistTitle)
  playlistGrid.append(cardLi)
})

const nowPlaying = document.querySelector('#now-playing-title')
const playlistCards = document.querySelectorAll('.playlist-card')

playlistGrid.addEventListener('click', (event) => {
  const clickedCard = event.target.closest('.playlist-card')
  if (clickedCard) {
    playlistCards.forEach(card => card.classList.remove('selected'))
    clickedCard.classList.add('selected')
    nowPlaying.textContent = event.target.textContent
  }
})

