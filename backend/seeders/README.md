# Chapter 3 Scenario Seeder Documentation

## Overview
This seeder creates a comprehensive RHCSA Chapter 3 scenario focused on file management operations from the command line.

## Scenario Details

### Basic Information
- **Name**: Manage Files from the Command Line — Chapter 3
- **ID**: `file-management-chapter3`
- **Mode**: Learning
- **Difficulty**: Beginner
- **Time Limit**: 45 minutes
- **Environment**: Standard SSH Terminal (Single Server)
- **Terminal**: serverb

### Learning Objectives
This scenario covers essential file management operations including:
- Creating directories and files with brace expansion
- Moving and copying files using patterns
- Creating directory hierarchies
- Using different removal commands (rm vs rmdir)
- Creating hard links for backup purposes
- Command navigation with cd -

### Step Breakdown

#### Step 1: Project Plans Directory
- Creates `~/Documents/project_plans/` directory
- Creates two empty `.odf` files using brace expansion
- Demonstrates `mkdir -p` and `touch` commands

#### Step 2: TV Episode Files
- Creates 12 files using brace expansion: `tv_season{1..2}_episode{1..6}.ogg`
- Shows efficient file creation patterns

#### Step 3: Mystery Chapter Files
- Creates 8 chapter files: `mystery_chapter{1..8}.odf`
- Simple brace expansion practice

#### Step 4: Video Directory Structure
- Creates `Videos/season1` and `Videos/season2` directories
- Moves episode files using wildcard patterns
- Demonstrates `mv` with wildcards

#### Step 5: Book Structure Hierarchy
- Creates complex directory structure: `Documents/my_bestseller/{chapters,editor,changes,vacation}`
- Shows nested directory creation

#### Step 6: Chapter Distribution
- Moves mystery chapters to appropriate directories
- Uses different brace patterns: `{1..2}` and `{7,8}`
- Demonstrates relative path navigation

#### Step 7: Copy with Navigation
- Copies specific episodes using wildcard patterns
- Uses `cd -` for directory navigation
- Shows command history navigation

#### Step 8: Bracket Pattern Copying
- Copies files using bracket pattern: `mystery_chapter[56].odf`
- Demonstrates difference between `[56]` and `{5,6}`

#### Step 9: Timestamped Backups
- Creates backup files with date stamps
- Uses `$(date +%F)` and `$(date +%s)` for unique naming

#### Step 10: Directory Removal
- Demonstrates proper directory removal techniques
- Shows difference between `rm` and `rmdir`
- Uses `rm -r` for recursive removal

#### Step 11: Hard Links
- Creates hard link backup for important files
- Shows link count in `ls -l` output
- Demonstrates `ln` command usage

## Technical Implementation

### Database Schema Mapping
The seeder properly maps to our MongoDB schema:
- Uses `MULTI_INPUT` for multi-step commands
- Uses `STANDARD_CLI` for single commands
- Proper `expectedInputs` array structure
- Comprehensive `responses` object with success/error/hint messages

### File Structure
```
backend/
├── seeders/
│   └── chapter3-scenario-seeder.ts
└── package.json (updated with seeder script)
```

## Usage

### Running the Seeder
```bash
cd backend
npm run seed:chapter3
```

### Verification
After running the seeder, verify with:
```bash
# Check if scenario exists
curl http://localhost:5000/api/scenarios/file-management-chapter3

# Check learning mode scenarios
curl http://localhost:5000/api/scenarios/modes/learning
```

## Frontend Integration

The scenario will automatically appear in:
- **Learning Mode** scenario list
- **Scenario ID**: `file-management-chapter3`
- **Terminal**: Interactive simulation with all 11 steps
- **Progress Tracking**: Full progress saving and retrieval

## Features

### Interactive Elements
- Multi-input command sequences
- Simulated terminal responses
- Step-by-step guidance
- Error handling and hints

### Educational Value
- Progressive difficulty
- Real-world file management scenarios
- Command pattern recognition
- Best practices demonstration

## Testing

The seeder has been tested and verified:
- ✅ Database integration working
- ✅ API endpoints responding correctly
- ✅ Frontend compatibility confirmed
- ✅ All 11 steps properly configured
- ✅ Mock data fallback system active

## Maintenance

To modify the scenario:
1. Edit `seeders/chapter3-scenario-seeder.ts`
2. Update the `chapter3Scenario` object
3. Re-run the seeder: `npm run seed:chapter3`

The seeder will update existing scenarios or create new ones as needed.
