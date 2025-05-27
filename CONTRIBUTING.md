
# Contributing to A Healthier You Counseling Website

Thank you for your interest in contributing to the A Healthier You Counseling Center website. This document provides guidelines for contributing to this project.

## 🏥 About This Project

This is a professional mental health therapy website serving Kevin B. Stachowiak, LMSW's practice in Grand Blanc, Michigan. The website focuses on providing accessible mental health resources and LGBTQ+ affirming care.

## 🤝 How to Contribute

### Reporting Issues

1. **Check existing issues** first to avoid duplicates
2. **Use the issue template** when creating new issues
3. **Provide detailed information:**
   - Clear description of the problem
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser/device information

### Suggesting Enhancements

1. **Check if the enhancement already exists**
2. **Create a detailed proposal:**
   - Clear description of the enhancement
   - Use cases and benefits
   - Potential implementation approach
   - Any relevant mockups or examples

### Code Contributions

#### Prerequisites
- Node.js 18+
- Git knowledge
- Familiarity with Next.js, React, and TypeScript
- Understanding of mental health website requirements

#### Development Setup

1. **Fork the repository**
2. **Clone your fork:**
   ```bash
   git clone https://github.com/your-username/a-healthier-you-counseling-website.git
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Add your actual environment variables
   ```
5. **Start development server:**
   ```bash
   npm run dev
   ```

#### Making Changes

1. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes following our guidelines:**
   - Follow TypeScript best practices
   - Maintain accessibility standards (WCAG 2.1 AA)
   - Ensure mobile responsiveness
   - Add appropriate tests if applicable
   - Update documentation as needed

3. **Test your changes:**
   ```bash
   npm run build
   npm run lint
   npm run type-check
   ```

4. **Commit your changes:**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

5. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**

## 📋 Code Standards

### TypeScript Guidelines
- Use strict TypeScript configuration
- Define proper interfaces and types
- Avoid `any` type usage
- Use meaningful variable and function names

### React Guidelines
- Use functional components with hooks
- Implement proper error boundaries
- Follow React best practices for performance
- Use memo and useMemo appropriately

### Accessibility Requirements
- Maintain WCAG 2.1 AA compliance
- Use semantic HTML elements
- Provide proper ARIA labels
- Ensure keyboard navigation works
- Test with screen readers

### Styling Guidelines
- Use Tailwind CSS classes consistently
- Follow the established color palette (sage green theme)
- Ensure responsive design for all screen sizes
- Maintain consistent spacing and typography

### Mental Health Content Guidelines
- Use person-first language
- Avoid stigmatizing terminology
- Ensure content is trauma-informed
- Include appropriate trigger warnings when necessary
- Maintain professional and compassionate tone

## 🔒 Security and Privacy

### HIPAA Considerations
- Never include real patient information in code
- Ensure all forms handle data securely
- Follow data minimization principles
- Implement proper error handling to avoid data leaks

### Security Best Practices
- Validate all user inputs
- Use environment variables for sensitive data
- Implement proper authentication and authorization
- Follow secure coding practices

## 📝 Commit Message Guidelines

Use conventional commit format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

Example:
```
feat: add mental health assessment tool

- Implement PHQ-9 depression screening
- Add scoring algorithm and recommendations
- Include accessibility features for screen readers
- Add mobile-responsive design
```

## 🧪 Testing Guidelines

### Manual Testing
- Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- Verify mobile responsiveness
- Check accessibility with screen readers
- Test form submissions and interactions

### Automated Testing
- Write unit tests for utility functions
- Add integration tests for critical user flows
- Ensure all tests pass before submitting PR

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for complex functions
- Document component props and interfaces
- Include usage examples where helpful

### User Documentation
- Update README.md for new features
- Add setup instructions for new dependencies
- Document configuration changes

## 🎯 Priority Areas

We especially welcome contributions in these areas:
- Accessibility improvements
- Performance optimizations
- Mobile user experience enhancements
- SEO improvements
- Security enhancements
- Mental health resource additions

## ❓ Questions and Support

If you have questions about contributing:
- Check existing documentation first
- Create an issue for discussion
- Contact the maintainers directly

## 📞 Contact Information

For questions about this project:
- **Email**: help@ahycc.com
- **Phone**: (866) 227-2708
- **Address**: 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439

## 🙏 Recognition

Contributors will be recognized in:
- Project README.md
- Release notes for significant contributions
- Special thanks for ongoing contributors

Thank you for helping make mental health resources more accessible and improving the experience for those seeking therapy services!
