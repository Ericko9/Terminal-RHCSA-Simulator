import mongoose from 'mongoose';

export const mockScenarios = [
  {
    _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'),
    id: 'file-management-learning',
    name: 'File Management Basics',
    description: 'Learn fundamental file and directory operations including creating, copying, moving, and deleting files.',
    mode: 'learning',
    difficulty: 'beginner',
    environmentType: 'standard-ssh',
    multiTerminal: false,
    terminals: ['workstation'],
    steps: [
      {
        stepNumber: 1,
        targetTerminal: 'workstation',
        instruction: 'Create a directory named "projects" in your home directory',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'mkdir projects',
            response: '[student@workstation ~]$ mkdir projects\n[student@workstation ~]$'
          }
        ],
        responses: {
          success: 'Directory created successfully!',
          error: 'Command not found or incorrect syntax. Try using the mkdir command.',
          hint: 'Use the mkdir command to create a new directory.'
        }
      },
      {
        stepNumber: 2,
        targetTerminal: 'workstation',
        instruction: 'Navigate into the projects directory',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'cd projects',
            response: '[student@workstation ~]$ cd projects\n[student@workstation ~/projects]$'
          }
        ],
        responses: {
          success: 'Successfully changed directory!',
          error: 'Directory not found. Make sure you created the projects directory first.',
          hint: 'Use the cd command to change to the projects directory.'
        },
        nextPromptConfig: {
          user: 'student',
          host: 'workstation',
          directory: '~/projects',
          symbol: '$'
        }
      },
      {
        stepNumber: 3,
        targetTerminal: 'workstation',
        instruction: 'Create an empty file named "readme.txt"',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'touch readme.txt',
            response: '[student@workstation ~/projects]$ touch readme.txt\n[student@workstation ~/projects]$'
          }
        ],
        responses: {
          success: 'File created successfully!',
          error: 'File creation failed. Use the touch command to create empty files.',
          hint: 'Use the touch command to create an empty file.'
        }
      },
      {
        stepNumber: 4,
        targetTerminal: 'workstation',
        instruction: 'List the contents of the current directory to verify the file was created',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'ls',
            response: '[student@workstation ~/projects]$ ls\nreadme.txt\n[student@workstation ~/projects]$'
          }
        ],
        responses: {
          success: 'Directory contents listed successfully!',
          error: 'Use the ls command to list directory contents.',
          hint: 'Use the ls command to show files in the current directory.'
        }
      },
      {
        stepNumber: 5,
        targetTerminal: 'workstation',
        instruction: 'Copy readme.txt to backup.txt',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'cp readme.txt backup.txt',
            response: '[student@workstation ~/projects]$ cp readme.txt backup.txt\n[student@workstation ~/projects]$'
          }
        ],
        responses: {
          success: 'File copied successfully!',
          error: 'Use the cp command: cp source destination',
          hint: 'Use cp followed by the source file and destination file names.'
        }
      }
    ],
    createdBy: new mongoose.Types.ObjectId('507f1f77bcf86cd799439012'),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439012'),
    id: 'user-management-learning',
    name: 'User Management & Root Access',
    description: 'Learn to switch between users, manage user accounts, and understand privilege escalation.',
    mode: 'learning',
    difficulty: 'intermediate',
    environmentType: 'standard-ssh',
    multiTerminal: false,
    terminals: ['workstation'],
    steps: [
      {
        stepNumber: 1,
        targetTerminal: 'workstation',
        instruction: 'Check your current user identity',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'whoami',
            response: '[student@workstation ~]$ whoami\nstudent\n[student@workstation ~]$'
          }
        ],
        responses: {
          success: 'Current user verified!',
          error: 'Use the whoami command to check your current username.',
          hint: 'Type "whoami" to see your current username.'
        }
      },
      {
        stepNumber: 2,
        targetTerminal: 'workstation',
        instruction: 'Switch to the root user. Use "redhat" as the password when prompted.',
        interactionType: 'MULTI_INPUT',
        expectedInputs: [
          {
            input: 'su -',
            response: 'Password: ',
            isPassword: false
          },
          {
            input: 'redhat',
            response: 'Last login: Sun Sep 21 11:15:23 2025 on pts/0\n[root@workstation ~]#',
            isPassword: true
          }
        ],
        responses: {
          success: 'Successfully switched to root user!',
          error: 'Authentication failed. Make sure to use the correct password.',
          hint: 'Use "su -" to switch to root user with a login shell, then enter the password "redhat".'
        },
        nextPromptConfig: {
          user: 'root',
          host: 'workstation',
          directory: '~',
          symbol: '#'
        }
      },
      {
        stepNumber: 3,
        targetTerminal: 'workstation',
        instruction: 'Verify you are now the root user',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'whoami',
            response: '[root@workstation ~]# whoami\nroot\n[root@workstation ~]#'
          }
        ],
        responses: {
          success: 'Root user verified!',
          error: 'Use whoami to check your current user identity.',
          hint: 'Type "whoami" to verify you are now the root user.'
        }
      }
    ],
    createdBy: new mongoose.Types.ObjectId('507f1f77bcf86cd799439012'),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];
