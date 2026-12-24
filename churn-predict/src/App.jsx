import {createBrowserRouter,RouterProvider} from "react-router-dom";
import './App.css'
import Home from './components/Home';
import Root from "./components/Root";
import Registration from "./components/Registration";
import ErrorPage from "./components/ErrorPage";
import TrainingData from "./components/TrainingData";
import NewData from "./components/NewData"
import Results from "./components/Results";
import HowItWorks from "./components/HowItWorks";
import History from "./components/History";
import Profile from "./components/Profile";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {path: '/', element: <Home></Home>},
      {path: '/registration', element: <Registration></Registration>},
      {path: '/training-data', element: <TrainingData></TrainingData>},
      {path: '/new-data', element: <NewData></NewData>},
      {path: '/results', element: <Results></Results>},
      {path: '/history', element: <History></History>},
      {path: '/how-it-works', element: <HowItWorks></HowItWorks>},
      {path: '/profile', element: <Profile></Profile>}
    ]
  }
])

function App() {
  return (
    <>
      <RouterProvider router= {router}></RouterProvider>
    </>
  )
}

export default App
