# PrimeReact Setup in Remix

This project has been successfully configured to use PrimeReact components with Remix.

## What's Been Set Up

### 1. Dependencies
- PrimeReact is already installed (`primereact: ^10.9.6`)
- All necessary CSS files are loaded via CDN in `app/root.tsx`

### 2. CSS Integration
The following PrimeReact stylesheets are loaded in `app/root.tsx`:
- **Theme**: Lara Light Blue theme
- **Core CSS**: PrimeReact core styles
- **Icons**: PrimeIcons for component icons

### 3. Example Components
- **Homepage** (`/`): Basic PrimeReact components with Tailwind integration
- **Components Showcase** (`/components`): Comprehensive examples of various PrimeReact components

## Available Components

The following PrimeReact components are demonstrated:

### Basic Components
- `Button` - Various button styles and severities
- `Card` - Content containers with headers
- `InputText` - Text input fields
- `Toast` - Notification messages

### Form Components
- `Dropdown` - Select dropdowns
- `Calendar` - Date picker
- `Checkbox` - Checkbox inputs
- `RadioButton` - Radio button groups

### Data Components
- `DataTable` - Sortable data tables
- `Column` - Table columns

## Usage Examples

### Basic Button
```tsx
import { Button } from 'primereact/button';

<Button label="Click me!" icon="pi pi-check" />
```

### Card with Content
```tsx
import { Card } from 'primereact/card';

<Card title="My Card" className="shadow-lg">
  <p>Card content goes here</p>
</Card>
```

### Form Input
```tsx
import { InputText } from 'primereact/inputtext';
import { useState } from 'react';

const [value, setValue] = useState('');

<InputText
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="Enter text..."
  className="w-full"
/>
```

## Styling with Tailwind

PrimeReact components work seamlessly with Tailwind CSS. You can:

1. **Add Tailwind classes** to PrimeReact components:
   ```tsx
   <Button className="w-full bg-blue-500 hover:bg-blue-600" />
   ```

2. **Override PrimeReact styles** with Tailwind utilities:
   ```tsx
   <Card className="shadow-lg border-2 border-gray-200" />
   ```

3. **Combine both** for custom styling:
   ```tsx
   <InputText className="w-full border-gray-300 focus:border-blue-500" />
   ```

## Available Themes

PrimeReact comes with multiple themes. To change themes, update the theme CSS link in `app/root.tsx`:

### Current Theme
- **Lara Light Blue**: `lara-light-blue/theme.css`

### Alternative Themes
- **Lara Light Indigo**: `lara-light-indigo/theme.css`
- **Lara Dark Blue**: `lara-dark-blue/theme.css`
- **Lara Dark Indigo**: `lara-dark-indigo/theme.css`
- **Saga Blue**: `saga-blue/theme.css`
- **Vela Blue**: `vela-blue/theme.css`
- **Arya Blue**: `arya-blue/theme.css`

## Next Steps

1. **Explore Components**: Visit `/components` to see all available components
2. **Customize Theme**: Change the theme CSS link for different styling
3. **Add More Components**: Import additional PrimeReact components as needed
4. **Server-Side Rendering**: PrimeReact works well with Remix's SSR capabilities

## Resources

- [PrimeReact Documentation](https://primereact.org/)
- [PrimeReact Components](https://primereact.org/components/)
- [PrimeIcons](https://primereact.org/icons/)
- [Remix Documentation](https://remix.run/docs) 