# Button Component

A centralized, customizable Button component built with shadcn/ui design system, tailored for the Cyberglobe Explorer theme.

## Installation

The Button component uses the following dependencies (already installed):
- `@radix-ui/react-slot` - For composition
- `class-variance-authority` - For variant management
- `clsx` & `tailwind-merge` - For className utilities

## Usage

```tsx
import { Button } from "@/components/ui/button";

// Default button
<Button onClick={handleClick}>
  Click me
</Button>

// With variants
<Button variant="outline">Outline Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="glow" size="iconLg">🎲</Button>

// Disabled state
<Button disabled>Disabled</Button>

// With icons
<Button>
  <span>Start Journey</span>
  <span>✈️</span>
</Button>
```

## Variants

### `variant` prop

- **`default`** (default) - Gradient button with cyan to red gradient, border, and glow effects
  - Perfect for primary actions
  - Example: "Start Journey" button

- **`outline`** - Transparent background with border
  - Used for secondary actions
  - Example: "Cancel" button

- **`secondary`** - Cyan/blue themed button
  - Alternative action button
  - Subtle glow effect

- **`ghost`** - Transparent with no border, shows background on hover
  - Used for destination list items
  - Minimal visual weight

- **`danger`** - Red themed button for destructive actions
  - Red border and background
  - Warning glow effect

- **`glow`** - Enhanced gradient with stronger glow effects
  - Used for the randomize button (🎲)
  - Maximum visual impact
  - Scale animation on hover

- **`link`** - Text-only button with underline on hover
  - Cyan colored text
  - No background or border

### `size` prop

- **`default`** - Standard size (h-10, px-4, py-2)
- **`sm`** - Small size (h-9, px-3)
- **`lg`** - Large size (h-11, px-8)
- **`xl`** - Extra large (h-14, px-10, text-base)
- **`icon`** - Square button for icons (10x10)
- **`iconLg`** - Large square button for icons (16x16)

## Examples in the Codebase

### 1. Randomize Destination Button
```tsx
<Button
  onClick={randomizeDestination}
  disabled={isMoving || isLotteryActive}
  variant="glow"
  size="iconLg"
  className="absolute bottom-6 right-6 z-20 group"
  title="Randomize Destination"
>
  <span className="text-3xl group-hover:rotate-180 transition-transform duration-500">
    🎲
  </span>
</Button>
```

### 2. Destination List Buttons
```tsx
<Button
  onClick={() => travelToDestination(dest)}
  disabled={isMoving}
  variant="ghost"
  className="w-full h-auto text-left p-4 rounded-xl..."
>
  <div className="flex items-center justify-between relative z-10 w-full">
    {/* Content */}
  </div>
</Button>
```

### 3. Trip Itinerary Actions
```tsx
{/* Cancel button */}
<Button
  onClick={onClose}
  variant="outline"
  className="text-sm sm:text-base"
>
  Cancel
</Button>

{/* Start Journey button */}
<Button
  onClick={handleStartTravel}
  disabled={isGenerating}
  variant="default"
  size="lg"
  className="text-sm sm:text-base disabled:hover:scale-100"
>
  <span>Start Journey</span>
  <span className="text-lg sm:text-xl">✈️</span>
</Button>
```

### 4. Close Button (Icon)
```tsx
<Button
  onClick={onClose}
  variant="ghost"
  size="icon"
  className="flex-shrink-0 hover:bg-[#a2171d]/20"
  title="Close"
>
  <span className="text-2xl text-white/70">×</span>
</Button>
```

## Customization

You can extend the Button component by:

1. **Adding custom className** - All Tailwind classes are merged properly
```tsx
<Button className="custom-classes">Button</Button>
```

2. **Combining with group animations**
```tsx
<Button className="group">
  <span className="group-hover:rotate-180">🎲</span>
</Button>
```

3. **Using asChild prop** for composition
```tsx
<Button asChild>
  <Link href="/destination">Go</Link>
</Button>
```

## Theme Integration

The Button component is specifically designed for the Cyberglobe Explorer theme with:

- **Colors**: Uses your app's cyan (`#86c0d5`) and red (`#a2171d`) palette
- **Animations**: Built-in scale, glow, and hover effects
- **Borders**: Futuristic border styles with transparency
- **Shadows**: Custom shadow effects for depth and glow
- **Typography**: Matches your app's bold, tracked font style

## Accessibility

The Button component includes:
- Proper focus states with ring effects
- Disabled state handling
- ARIA-friendly structure
- Keyboard navigation support

## File Structure

```
src/
├── lib/
│   └── utils.ts              # cn() utility function
└── components/
    └── ui/
        ├── button.tsx         # Button component
        └── index.ts          # Barrel export
```

## Best Practices

1. **Use semantic variants**: Choose variants that match the action's importance
2. **Consistent sizing**: Stick to standard sizes unless custom styling is needed
3. **Combine with icons**: Use emojis or lucide-react icons for visual clarity
4. **Disable when needed**: Always disable buttons during loading/processing states
5. **Provide feedback**: Use loading states and animations for user feedback

## Migration from Custom Buttons

All custom button implementations have been replaced with this component:

✅ **TravelGlobe.tsx**
- Randomize button (🎲)
- Destination list items

✅ **TripItinerary.tsx**
- Close button (×)
- Cancel button
- Start Journey button

## Future Extensions

Consider adding these variants/features as needed:
- `success` variant (green theme)
- `warning` variant (yellow/orange theme)
- `loading` prop for automatic loading state
- `iconLeft` and `iconRight` slots
- Size-specific responsive classes

