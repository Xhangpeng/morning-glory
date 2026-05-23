import fs from 'fs';
import path from 'path';

const sourceCandidates = [
  path.join(process.cwd(), 'public', 'IMAGES'),
  path.join(process.cwd(), '..', 'IMAGES'),
];
const sourceDir = sourceCandidates.find((candidate) => fs.existsSync(candidate));
const targetDir = path.join(process.cwd(), 'public', 'assets-images');

if (!sourceDir) {
  if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
    console.log(`No external image source folder found. Using committed assets in ${targetDir}.`);
    process.exit(0);
  }

  throw new Error(`No image source folder found and no committed assets were found. Checked: ${sourceCandidates.join(', ')}`);
}

// Ensure target directory exists
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const specialMappings = {
  'BACKGROUND IMG 4.jpg': ['background-img-4.jpg'],
  'BACKGROUND-IMG-1.jpg': ['background-img-1.jpg'],
  'BACKGROUND-IMG-2.jpg': ['background-img-2.jpg'],
  'BACKGROUND-IMG-3.jpg': ['background-img-3.jpg'],
  'HOTEL-MANAGEMENT.png': ['hotel-management.png'],
  "SCHOOL'S LOGO.jpg": ['school-logo.jpg', 'school-logo.png'],
  'asst. adiministrator bhoj singh rawal.jpg': ['assistant-administrator-bhoj-singh-rawal.jpg', 'asst-administrator-bhoj-singh-rawal.jpg'],
  'education-faculty.png': ['education-faculty.png', 'education-faculty-clean.jpg'],
  'principal bibek raj kalouni.jpg': ['principal-bibek-raj-kalouni.jpg'],
  'tulsi chand accountant.jpg': ['tulsi-chand-accountant.jpg'],
  'vice-principal mahesh chaudhary.jpg': ['vice-principal-mahesh-chaudhary.jpg'],
  'gal and project.jpg': ['computer-lab-clean.jpg'],
  'tour +.jpg': ['boating-picnic.jpg'],
  'computer lab.jpeg': ['computer-lab.jpeg', 'computer-lab-clean.jpg'],
  'hotel management.png': ['hotel-management.png'],
  'law faculty.png': ['law-faculty.png'],
  'vision.png': ['vision.png'],
  'mission.png': ['mission.png']
};

try {
  const files = fs.readdirSync(sourceDir);
  console.log(`Found ${files.length} files in ${sourceDir}`);

  files.forEach(file => {
    const srcPath = path.join(sourceDir, file);
    
    // 1. Process special custom mappings
    if (specialMappings[file]) {
      specialMappings[file].forEach(targetName => {
        const destPath = path.join(targetDir, targetName);
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied (Special): ${file} -> ${targetName}`);
      });
    }

    // 2. Base normalization (lowercase, space to hyphen)
    const normalizedName = file
      .toLowerCase()
      .replace(/[\s_]+/g, '-')
      .replace(/['-]/g, '-'); // keep single dash style

    const destPath = path.join(targetDir, normalizedName);
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied (Normalized): ${file} -> ${normalizedName}`);
  });

  console.log('Successfully copied all images!');
} catch (error) {
  console.error('Error during image copy:', error);
}
