import './style.scss'

function Task (props) {

    const{
        onClick,
        isActiveBtn,
        activeLinesForText,
    }=props

    return(
        <div className='task-info'>
            <button
              className={`task-agree-btn ${isActiveBtn.activeClassBtn?'ACTIVE_button':'DEFAULT_button'}`}
              onClick={onClick}
              >
                ✔
            </button>
            <p className='task-text'> <span>{activeLinesForText.first===false?'ПЕРВАЯ':'ВТОРАЯ'}</span> задача!</p>
        </div>
    )

}

export default Task