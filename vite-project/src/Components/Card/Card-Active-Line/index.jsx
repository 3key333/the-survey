import './style.scss'

function CardActiveLine (props) {

    const{
        activeLine,
    }=props
    return(
        <div className='active-line-container'>
            <div className={`first-active-line ${activeLine.first?'ACTIVE_line':''}`}></div> 
            <div className={`second-active-line ${activeLine.second?'ACTIVE_line':''}`}></div>
        </div>
    )

}

export default CardActiveLine