import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'
import RegistrationForm from './components/RegistrationForm'
import ColorPicker from './components/ColorPicker'
import UserList from './components/UserList'
import ProductSearch from './components/ProductSearch'
import PostList from './components/PostList'
import SimpleTechCard from './components/TechnologyCard'
import Dashboard from './components/Dashboard'
import TechnologyForm from './components/TechnologyForm'
import WorkingAccessibleForm from './components/WorkingAccessibleForm'
import DataImportExport from './components/DataImportExport'
import WindowSizeTracker from './components/WindowSizeTracker'
import UserProfile from './components/UserProfile'
import ContactForm from './components/ContactForm'
import ProgressBar from './components/ProgressBar'
import QuickActions from './components/QuickActions'
import TechnologyCard from './components/TechnologyCard'

function App() {
  const [technologies, setTechnologies] = useState([
    { 
      id: 1, 
      title: 'React Components', 
      description: 'Изучение базовых компонентов React', 
      status: 'completed', 
      category: 'frontend',
      notes: 'Изучены основы JSX и компоненты'
    },
    { 
      id: 2, 
      title: 'Node.js Basics', 
      description: 'Основы серверного JavaScript', 
      status: 'in-progress', 
      category: 'backend',
      notes: 'Работа с модулями и пакетами'
    },
    { 
      id: 3, 
      title: 'TypeScript', 
      description: 'Типизированное надмножество JavaScript', 
      status: 'not-started', 
      category: 'language',
      notes: ''
    },
    { 
      id: 4, 
      title: 'Material-UI', 
      description: 'Библиотека компонентов для React', 
      status: 'in-progress', 
      category: 'ui-library',
      notes: 'Изучаю Grid и Card компоненты'
    }
  ])

  const updateTechnologyStatus = (id, newStatus) => {
    setTechnologies(prev => 
      prev.map(tech => 
        tech.id === id ? { ...tech, status: newStatus } : tech
      )
    )
  }

  const updateTechnologyNotes = (id, newNotes) => {
    setTechnologies(prev => 
      prev.map(tech => 
        tech.id === id ? { ...tech, notes: newNotes } : tech
      )
    )
  }

  const markAllCompleted = () => {
    setTechnologies(prev => 
      prev.map(tech => ({ ...tech, status: 'completed' }))
    )
  }

  const resetAllStatuses = () => {
    setTechnologies(prev => 
      prev.map(tech => ({ ...tech, status: 'not-started' }))
    )
  }

  const completedCount = technologies.filter(t => t.status === 'completed').length
  const progress = technologies.length > 0 
    ? Math.round((completedCount / technologies.length) * 100) 
    : 0

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎓 Трекер изучения технологий</h1>
        <div className="progress-container">
          <ProgressBar 
            progress={progress}
            label="Общий прогресс"
            color="#4CAF50"
            height={20}
            animated={true}
          />
          <p>{completedCount} из {technologies.length} технологий изучено</p>
        </div>
      </header>

      <main className="app-main">
        <div className="components-grid">
          <section className="component-section">
            <h2>📊 Панель управления</h2>
            <Dashboard technologies={technologies} />
          </section>

          <section className="component-section">
            <h2>🧩 Базовые компоненты</h2>
            <div className="basic-components">
              <Counter />
              <ColorPicker />
              <WindowSizeTracker />
            </div>
          </section>

          <section className="component-section">
            <h2>📝 Формы</h2>
            <div className="forms-grid">
              <RegistrationForm />
              <ContactForm />
              <TechnologyForm 
                onSave={(data) => console.log('Сохранена технология:', data)}
                onCancel={() => console.log('Отмена')}
              />
              <WorkingAccessibleForm />
            </div>
          </section>

          <section className="component-section">
            <h2>🔗 Работа с API</h2>
            <div className="api-components">
              <UserList />
              <ProductSearch />
              <PostList />
              <UserProfile />
            </div>
          </section>

          <section className="component-section">
            <h2>🔄 Импорт/Экспорт</h2>
            <DataImportExport />
          </section>

          <section className="component-section">
            <h2>🚀 Быстрые действия</h2>
            <QuickActions 
              onMarkAllCompleted={markAllCompleted}
              onResetAll={resetAllStatuses}
              technologies={technologies}
            />
          </section>

          <section className="component-section">
            <h2>💻 Технологии</h2>
            <div className="technologies-list">
              {technologies.map(tech => (
                <SimpleTechCard 
                  key={tech.id}
                  technology={tech}
                  onStatusChange={updateTechnologyStatus}
                />
              ))}
            </div>
          </section>

          <section className="component-section">
            <h2>📋 Карточки технологий</h2>
            <div className="technology-cards-grid">
              {technologies.map(tech => (
                <TechnologyCard 
                  key={tech.id}
                  tech={tech}
                  onUpdateNotes={updateTechnologyNotes}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>Итоговая контрольная работа по курсу "Фронтенд и бэкенд разработка"</p>
        <p>Семестр 1, 2025/2026 учебный год</p>
      </footer>
    </div>
  )
}

export default App