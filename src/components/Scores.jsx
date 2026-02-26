import React from 'react'

function ColorScore(score){
    if(score<50){
        return "warning"
    }else{
        return ""
    }
}
 

const Scores = ({courseName,courseResults}) => {

    const Calculate=()=>{
        const Scores= courseResults.map(students=>students.score);
        const Average=(Scores.reduce((a,b)=>a+b,0)/Scores.length).toFixed(1)
        const Min=Math.min(...Scores)
        const Max=Math.max(...Scores)
        return {Average,Min,Max}
    }
    const cal=Calculate();
  return (
    <div>
      <main className="scores-container">
        <div className="scores">
          <h1>{courseName}</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {courseResults.map((students,index)=>(
                <tr key={index}>
                    <td>{students.firstName} </td>
                    <td>{students.lastName}</td>
                    <td className={ColorScore(students.score)}>{students.score}</td>
                </tr>
            ))}
            </tbody>
          </table>
          <div className='statistic'>
                <table>
                    <thead className='head'>
                        <th>AVERAGE</th>
                        <th>MIN</th>
                        <th>MAX</th>
                    </thead>
                    <tbody className='data'>
                        <td>{cal.Average}</td>
                        <td>{cal.Min}</td>
                        <td>{cal.Max}</td>
                    </tbody>
                </table>
            </div>
        </div>
      </main>
    </div>
  )
}

export default Scores

