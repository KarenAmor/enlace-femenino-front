import IcoMoon, {IconProps} from 'react-icomoon';
import iconSet from '@/theme/icons/icon-selection.json';

export function IconComponent(props: IconProps) {
  return <IcoMoon iconSet={iconSet} {...props} aria-label={props.icon} />;
}
