const Header = ({ course }) => {
  return <h1>{course}</h1>
}
const Part = ({ name, exercises }) => {
  return <p>{name} {exercises}</p>
}

const Content = ({ parts, exercises }) => {
  return (
   <div>
      <Part name={parts.part1.name} exercises={parts.part1.exercises} />
      <Part name={parts.part2.name} exercises={parts.part2.exercises} />
      <Part name={parts.part3.name} exercises={parts.part3.exercises} />
    </div>
  )
}

const Total = ({ exercises }) => {
  return <p>Number of exercises {parts.part1.exercises + parts.part2.exercises + parts.part2.exercises}</p>
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 = {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 = {
    name: 'State of a component',
    exercises: 14
  }
  const parts = {part1,part2,part3}

  return (
    <div>
      <Header course />
      <Content parts={parts} exercises={exercises} />
      <Total exercises={exercises} />
    </div>
  )
}

export default App
