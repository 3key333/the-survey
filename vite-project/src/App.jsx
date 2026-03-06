import { useEffect, useState } from 'react'
import './App.scss'
import CardActiveLine from './Components/Card/Card-Active-Line'
import NextTasksButton from './Components/Card/Card-Button'
import Task from './Components/Card/Card-Task'

function App() {

  // ACTIVITY for LINES

  const [activeLine , setActiveLine] = useState({
    first: false,
    second: false
  })

  const handleActiveLine = () => {
    // если текущее значение - неактивно => делаем активным
    if(!activeLine.first){
      setActiveLine({
        first: true,
        second: false
      })
    }else if(!activeLine.second){
      setActiveLine({
        first: true,
        second: true
      })
    }
  }

  // console.log(`Текущее состаяние линий:`, activeLine.first,activeLine.second)

  // ACTIVITY for BUTTON

  const [activeButton , setActiveButton] = useState({
    activeClassBtn: false
  })

  const handleActiveButton = () => {
    // если кнопка выключена
    if(!activeButton.activeClassBtn){
      setActiveButton({
        activeClassBtn: true
      })
    }
    //если кнопка включена
    else if(activeButton.activeClassBtn){
      setActiveButton({
        activeClassBtn: false
      })
    }
  }

  // console.log(`кнопка активна?`,activeButton.activeClassBtn)

  useEffect(()=>{
// по клику на NEXT изменяются линии поэтому цепляем их 
    if(activeLine.first){
// чтобы effect работал нам нужна функция которая будет менять кнопку
      setActiveButton({
        activeClassBtn: false
      })
    }
  }, [activeLine.first])
  

  return (
    <div>
      <div className='card-main'>
        <div className='card-inner'>

          <div className='card-top'>
            <CardActiveLine activeLine={activeLine}/>
          </div>

          <div className='card-bot'>
            <Task onClick={handleActiveButton} isActiveBtn={activeButton} activeLinesForText={activeLine}/>
          </div>

        </div>
      </div>

      <NextTasksButton onClick={handleActiveLine} isActiveBtnNext={activeButton}/>
    </div>
  )
}

export default App

