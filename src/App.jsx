import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardLayout from './components/DashboardLayout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import AIChat from './pages/AIChat'
import Dashboard from './pages/Dashboard'
import RewardShop from './pages/RewardShop'
import Quiz from './pages/Quiz'
import MockExam from './pages/MockExam'
import Certificate from './pages/Certificate'
import TeacherSupport from './pages/TeacherSupport'

export default function App() {
    return (
        <Router>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/ai-chat" element={<AIChat />} />
                    <Route path="/certificate" element={<Certificate />} />
                    <Route path="/teachers" element={<TeacherSupport />} />
                </Route>
                <Route element={<DashboardLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/shop" element={<RewardShop />} />
                    <Route path="/quiz" element={<Quiz />} />
                    <Route path="/mock-exam" element={<MockExam />} />
                </Route>
            </Routes>
        </Router>
    )
}
