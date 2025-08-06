import './App.css'
import { useState } from 'react'

function App() {
  let [like, setLikes] = useState(0);
  let [dislike, setDislikes] = useState(0);
  let [like_class, setLikeClass] = useState('like-button')
  let [dislike_class, setDislikesClass] = useState('dislike-button')

  function likeFunction() {
    setLikes(1)
    setLikeClass('liked')
    if (like === 0) {
      setLikes(1)
      setLikeClass('like')
    }
    else if (like === 1) {
      setLikeClass('like-button')
      setLikes(0)
    }
    else if (dislike === 1) {
      setDislikes(0)
    }
    
    // Changing counting and UI when we click on the like function
    if (dislike === 1){
      setDislikes(0)
      setDislikesClass('dislike-button')
    }
  }
  function dislikeFunction() {
    setDislikes(1)
    setDislikesClass('dislike-button')
    if (dislike === 0) {
      setDislikes(1)
      setDislikesClass('dislike')
    }
    else if (dislike === 1) {
      setDislikes(0)
      setDislikesClass('dislike-button')
    }
    else if (like === 1) {
      setLikes(0)
    }
    // Changing counting and UI when we click on the dislike function
    if (like === 1){
      setLikes(0)
      setLikeClass('like-button')
    }
  }
  return (
    <div className='container'>
      <div className="likes">
        <button className={like_class} onClick={likeFunction}>👍</button>
        <p className="likes-counter">Likes:{like}</p>
      </div>
      <div className="dislikes">
        <button className={dislike_class} onClick={dislikeFunction}>👎</button>
        <p className="dislikes-counter">Dislike:{dislike}</p>
      </div>
    </div>
  )

}

export default App