import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import PlayersProvider from "./PlayersProvider";
import {BrowserRouter} from "react-router";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
          <PlayersProvider>
              <App />
          </PlayersProvider>
      </BrowserRouter>
  </StrictMode>,
)
