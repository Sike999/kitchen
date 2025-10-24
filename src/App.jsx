import { useState } from 'react'
import WelcomeSection from './components/WelcomeSection'
import Header from './components/header'
import IngridientSection from './components/IngridientSection'
import { Fragment } from 'react'
import { useParams } from 'react-router-dom'
import recipies from "./recipies.js"
import guide from "./guide.js"
import middleCategory from './middleCategory.js'
import GuideSection from './components/GuideSection.jsx'
import Footer from './components/footer.jsx'
import './App.css'

export default function App() {
  const { mealName } = useParams()

  const ingredients = recipies[mealName] || []
  const guideSteps = guide[mealName] || []

  function findMealByMealName(mealName) {
      for (const category in middleCategory) {
          for (const mealObj of middleCategory[category]) {
              for (const key in mealObj) {
                  if (key === mealName) {
                      return mealObj[key]
                  }
              }
          }
      }
      return null
  }

const meal = findMealByMealName(mealName)

  return (
    <Fragment>
      <Header head={meal.head}/>
      <WelcomeSection meal={meal.image} caption={meal.Name} description={meal.description} prep={meal.prep} cook={meal.cook} cal={meal.cal}/>
      <IngridientSection list={ingredients}/>
      <GuideSection list={guideSteps}/>
      <Footer/>
    </Fragment>
  )
  
}

