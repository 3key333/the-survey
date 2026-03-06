import './style.scss'

function NextTasksButton (props) {

    const{
        onClick,
        isActiveBtnNext,
    }=props

    return(
        <div className='btn-line'>
            <button
              className='btn-next'
              onClick={onClick}
              disabled={!isActiveBtnNext.activeClassBtn}
              >
                NEXT
            </button>
        </div>
    )
}

export default NextTasksButton