import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'
import { Model3D } from './components/Model3D'
import { FeaturedSoftware } from './components/FeaturedSoftware'

const themeComponents = getThemeComponents()

export function useMDXComponents(components?: Record<string, React.ComponentType<any>>) {
  return {
    ...themeComponents,
    Model3D,
    FeaturedSoftware,
    ...components,
  }
}
