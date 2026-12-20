import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import App from '../App'

afterEach(cleanup)

describe('Cloud Computing Frontend', () => {

  it('displays the project title - failure demo', () => {
    render(<App />)
    expect(screen.getByRole('heading', {
      name: 'Invalid Project Title'
    })).toBeInTheDocument()
  })

  it('displays the developer name', () => {
    render(<App />)
    expect(screen.getByText('Developed by Abdullah'))
      .toBeInTheDocument()
  })

  it('displays the project description', () => {
    render(<App />)
    expect(screen.getByText('Containerization and CI/CD Project'))
      .toBeInTheDocument()
  })

  it('displays the project technologies', () => {
    render(<App />)
    expect(screen.getByText('Linux | Docker | React | Docker Hub | Jenkins'))
      .toBeInTheDocument()
  })

  it('displays the application version', () => {
    render(<App />)
    expect(screen.getByText(/^Application Version: \d+\.\d+$/))
      .toBeInTheDocument()
  })

})
