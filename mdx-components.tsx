import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'
import { DeviceFinder } from './components/DeviceFinder'
import { Model3D } from './components/Model3D'
import { FeaturedSoftware } from './components/FeaturedSoftware'
import { SetupVideo } from './components/SetupVideo'

const themeComponents = getThemeComponents()

export function useMDXComponents(components?: Record<string, React.ComponentType<any>>) {
  return {
    ...themeComponents,
    Model3D,
    FeaturedSoftware,
    DeviceFinder,
    SetupVideo,
    ...components,
  }
}
