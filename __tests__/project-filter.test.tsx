import userEvent from '@testing-library/user-event'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { projects } from '@/data/projects'
import { ProjectFilter } from '@/components/projects/project-filter'

afterEach(() => {
  cleanup()
})

describe('ProjectFilter', () => {
  it('shows AI projects when AI / ML is selected', async () => {
    const user = userEvent.setup()

    render(<ProjectFilter projects={projects} />)

    await user.click(
      screen.getByRole('button', { name: 'AI / ML' }),
    )

    expect(
      screen.getByRole('heading', { name: 'Triage360' }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: 'Streetwise' }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', {
        name: 'EtenMall',
      }),
    ).not.toBeInTheDocument()
  })

  it('renders all four projects by default', () => {
    render(<ProjectFilter projects={projects} />)

    expect(
      screen.getByRole('heading', { name: 'Triage360' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'EtenMall' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Streetwise' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Horizon Desk' }),
    ).toBeInTheDocument()
  })

  it('shows Horizon Desk with a Devpost link and no live demo while the demo is unavailable', () => {
    render(<ProjectFilter projects={projects} />)

    expect(
      screen.getByRole('link', { name: /View Horizon Desk on Devpost/i }),
    ).toHaveAttribute('href', 'https://devpost.com/software/nexa-j9g8ys')
    expect(
      screen.queryByRole('link', { name: /live Horizon Desk/i }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /View Horizon Desk on GitHub/i }),
    ).not.toBeInTheDocument()
  })

  it('gives EtenMall a View project link to its case study and a disabled Try live demo marked Coming soon', () => {
    render(<ProjectFilter projects={projects} />)

    expect(
      screen.getByRole('link', { name: /Read the EtenMall case study/i }),
    ).toHaveAttribute('href', '/projects/etenmall')
    expect(screen.getByRole('link', { name: /Read the EtenMall case study/i })).toHaveTextContent('View project')

    const demo = screen.getByRole('button', { name: /Try live demo/i })
    expect(demo).toBeDisabled()
    expect(demo).toHaveTextContent('Coming soon')
    expect(document.querySelector('a[href="https://app.etenmall.com"]')).toBeNull()
  })

  it('marks the active category with aria-pressed', async () => {
    const user = userEvent.setup()

    render(<ProjectFilter projects={projects} />)

    const aiButton = screen.getByRole('button', { name: 'AI / ML' })
    expect(aiButton).toHaveAttribute('aria-pressed', 'false')

    await user.click(aiButton)

    expect(aiButton).toHaveAttribute('aria-pressed', 'true')
  })

  it('restores all projects when All is selected again', async () => {
    const user = userEvent.setup()

    render(<ProjectFilter projects={projects} />)

    await user.click(screen.getByRole('button', { name: 'AI / ML' }))
    expect(
      screen.queryByRole('heading', { name: 'EtenMall' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'All' }))

    expect(
      screen.getByRole('heading', { name: 'Triage360' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'EtenMall' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Streetwise' }),
    ).toBeInTheDocument()
  })

  it('shows a quiet empty state for Entrepreneurship without inventing a project', async () => {
    const user = userEvent.setup()

    render(<ProjectFilter projects={projects} />)

    await user.click(screen.getByRole('button', { name: 'Entrepreneurship' }))

    expect(screen.queryAllByRole('heading')).toHaveLength(0)
    expect(
      screen.getByText('No projects in this category yet.'),
    ).toBeInTheDocument()
  })
})
