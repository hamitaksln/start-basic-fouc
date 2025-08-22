import { createFileRoute } from '@tanstack/react-router'
import { CssModuleTesting } from '~/components/css-module-testing'
export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="p-2">
      <h3>Welcome Home!!!</h3>
      <CssModuleTesting />
    </div>
  )
}
