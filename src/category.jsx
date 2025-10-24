import { Fragment } from "react";
import Header from './components/header'
import Footer from './components/footer.jsx'
import middleCategory from "./middleCategory.js";
import types from "./types.js";
import { useParams } from 'react-router-dom'
import CategorySection from "./components/categorySection.jsx";
import './index.css'

export default function Category() {
    const { categoryName } = useParams()
    let cat = null
    let img = null
    for (const obj in types) {
        const arr = types[obj]
        for (const element of arr) {
            if(element.categoryName === categoryName) {
                cat = element.Name
                img = element.image
            }
        }
    }
    const categoryMeals = middleCategory[categoryName] || []
    return(
        <Fragment>
            <Header head={cat}/>
            <CategorySection list={categoryMeals} img={img}/>
            <Footer/>
        </Fragment>
    )
}