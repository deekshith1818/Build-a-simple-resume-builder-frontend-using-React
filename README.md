# Resume Builder

A modern, responsive React-based resume builder with live preview functionality. Create and customize your professional resume in real-time with an intuitive interface.

## Features

✨ **Real-time Resume Preview** - See your resume update instantly as you type

📝 **Personal Details Form** - Add your name, email, phone, location, and professional summary

🎓 **Education Management** - Add, edit, and delete multiple education entries with dates

💼 **Skills Management** - Organize skills by categories (Technical, Languages, Soft Skills, Tools, Other)

📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

🎨 **Modern UI** - Clean, professional interface with smooth transitions and hover effects

🖨️ **Print/PDF Export** - Download or print your resume directly from the preview

⚡ **Live Synchronization** - Form inputs and preview stay perfectly in sync

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful, consistent icons
- **Vite** - Fast build tool and dev server

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resume-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Adding Personal Details
1. Click on the "Personal Details" tab
2. Fill in your name, email, phone, and location
3. Add a professional summary about yourself
4. Changes appear instantly in the preview

### Managing Education
1. Click on the "Education" tab
2. Enter your school/university name, degree, and field of study
3. Add start and end dates
4. Click "Add Education" to add the entry
5. Edit or delete entries using the action buttons

### Adding Skills
1. Click on the "Skills" tab
2. Enter a skill name
3. Select a category from the dropdown
4. Click "Add Skill" or press Enter
5. Skills are automatically grouped by category in the preview
6. Delete skills by clicking the trash icon

### Exporting Your Resume
1. Click the "Print/PDF" button in the preview section
2. Use your browser's print dialog to save as PDF or print directly

## Project Structure

```
src/
├── App.tsx                          # Root component with state management
├── components/
│   ├── Header.tsx                   # App header with branding
│   ├── MainLayout.tsx               # Two-column layout (form + preview)
│   ├── FormSection.tsx              # Tabbed form container
│   ├── PersonalDetailsForm.tsx      # Personal info inputs
│   ├── EducationForm.tsx            # Education management
│   ├── SkillsForm.tsx               # Skills management
│   ├── ResumePreview.tsx            # Preview container
│   ├── ResumeHeader.tsx             # Personal info display
│   ├── ResumeEducation.tsx          # Education display
│   └── ResumeSkills.tsx             # Skills display
├── types/
│   └── index.ts                     # TypeScript interfaces
└── main.tsx                         # React entry point
```

## Component Architecture

### State Management
The app uses React's `useState` hook for state management. The root `App.tsx` component maintains the resume data and passes update functions to child components.

### Data Flow
- **App.tsx** → Manages global resume state
- **MainLayout.tsx** → Splits UI into form and preview sections
- **FormSection.tsx** → Manages form tabs and passes data to form components
- **Form Components** → Handle user input and call update callbacks
- **ResumePreview.tsx** → Displays formatted resume from state
- **Preview Components** → Render individual resume sections

## Styling

The application uses Tailwind CSS for all styling. Key design features:

- **Color Scheme**: Blue-based professional theme
- **Typography**: Clear hierarchy with bold headings
- **Spacing**: Generous padding and margins for readability
- **Interactions**: Smooth transitions and hover effects
- **Icons**: Lucide React icons for visual clarity

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Building for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Future Enhancements

- [ ] Multiple resume templates
- [ ] Work experience section
- [ ] Certifications and awards
- [ ] Custom color themes
- [ ] Save/load resume data from local storage
- [ ] Export as Word document
- [ ] Drag-and-drop section reordering
- [ ] Resume templates gallery

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue on the repository.

---

**Happy Resume Building! 🚀**