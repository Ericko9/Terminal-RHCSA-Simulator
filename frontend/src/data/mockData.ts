export interface NextPromptConfig {
  user: string;
  host: string;
  directory: string;
  symbol: string;
}

export interface ExpectedInput {
  input: string;
  response: string;
  isPassword?: boolean;
}

export interface FileConfig {
  filePath: string;
  initialContent: string;
  expectedFinalContent: string;
}

export interface StepResponses {
  success: string;
  error: string;
  hint: string;
}

export interface Step {
  stepNumber: number;
  targetTerminal?: string | null; // Null if environment is 'CONSOLE'
  interactionType: 'STANDARD_CLI' | 'MULTI_INPUT' | 'EDITOR';
  instruction: string;
  
  // Unified array for all expected inputs
  expectedInputs: ExpectedInput[];
  
  // File editor configuration (null if not EDITOR type)
  fileConfig?: FileConfig | null;
  
  // Unified responses and hints
  responses: StepResponses;
  
  // Next prompt configuration (null if last step)
  nextPromptConfig?: NextPromptConfig | null;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  mode: 'learning' | 'test';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  environmentType: 'standard-ssh' | 'multi-ssh' | 'system-console';
  multiTerminal: boolean; // Kept for backward compatibility
  terminals: string[];
  timeLimit?: number; // in minutes, only for test mode
  steps: Step[];
}

export const mockScenarios: Scenario[] = [
  {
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
    ]
  },
  {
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
      },
      {
        stepNumber: 4,
        targetTerminal: 'workstation',
        instruction: 'Edit the /etc/hosts file to add an entry for node1.example.com with IP 192.168.1.100',
        interactionType: 'EDITOR',
        expectedInputs: [
          {
            input: 'vim /etc/hosts',
            response: 'Opening vim editor...'
          }
        ],
        fileConfig: {
          filePath: '/etc/hosts',
          initialContent: '127.0.0.1   localhost localhost.localdomain localhost4 localhost4.localdomain4\n::1         localhost localhost.localdomain localhost6 localhost6.localdomain6\n172.25.250.11 workstation.lab.example.com workstation',
          expectedFinalContent: '127.0.0.1   localhost localhost.localdomain localhost4 localhost4.localdomain4\n::1         localhost localhost.localdomain localhost6 localhost6.localdomain6\n172.25.250.11 workstation.lab.example.com workstation\n192.168.1.100 node1.example.com node1'
        },
        responses: {
          success: '"/etc/hosts" 4L, 220C written',
          error: 'Content does not match requirement',
          hint: 'Make sure to add the line "192.168.1.100 node1.example.com node1" to the file.'
        }
      },
      {
        stepNumber: 5,
        targetTerminal: 'workstation',
        instruction: 'Exit back to the student user',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'exit',
            response: '[root@workstation ~]# exit\nlogout\n[student@workstation ~]$'
          }
        ],
        responses: {
          success: 'Successfully returned to student user!',
          error: 'Use exit to return to the previous user session.',
          hint: 'Type "exit" to logout from root and return to student user.'
        },
        nextPromptConfig: {
          user: 'student',
          host: 'workstation',
          directory: '~',
          symbol: '$'
        }
      }
    ]
  },
  {
    id: 'network-configuration-console',
    name: 'Network Configuration from Console',
    description: 'Configure hostname and IP address using the system console interface.',
    mode: 'learning',
    difficulty: 'intermediate',
    environmentType: 'system-console',
    multiTerminal: false,
    terminals: ['console'],
    steps: [
      {
        stepNumber: 1,
        targetTerminal: null,
        instruction: 'Set the hostname to node1.network250.example.com',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'hostnamectl set-hostname node1.network250.example.com',
            response: 'Command: hostnamectl set-hostname node1.network250.example.com\nHostname has been set successfully.'
          }
        ],
        responses: {
          success: 'Hostname configured successfully!',
          error: 'Use hostnamectl set-hostname to configure the system hostname.',
          hint: 'Use hostnamectl set-hostname followed by the desired hostname.'
        }
      },
      {
        stepNumber: 2,
        targetTerminal: null,
        instruction: 'Configure the network interface with IP 172.25.250.11/24',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'nmcli con mod "System eth0" ipv4.addresses 172.25.250.11/24',
            response: 'Command: nmcli con mod "System eth0" ipv4.addresses 172.25.250.11/24\nConnection modified successfully.'
          }
        ],
        responses: {
          success: 'IP address configured successfully!',
          error: 'Use nmcli to modify the network connection with the specified IP address.',
          hint: 'Use nmcli con mod to modify the network connection with the IP address.'
        }
      },
      {
        stepNumber: 3,
        targetTerminal: null,
        instruction: 'Set the gateway to 172.25.250.254',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'nmcli con mod "System eth0" ipv4.gateway 172.25.250.254',
            response: 'Command: nmcli con mod "System eth0" ipv4.gateway 172.25.250.254\nGateway configured successfully.'
          }
        ],
        responses: {
          success: 'Gateway configured successfully!',
          error: 'Use nmcli to set the gateway address for the connection.',
          hint: 'Use nmcli con mod to set the gateway for the connection.'
        }
      },
      {
        stepNumber: 4,
        targetTerminal: null,
        instruction: 'Activate the network connection',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'nmcli con up "System eth0"',
            response: 'Command: nmcli con up "System eth0"\nConnection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)'
          }
        ],
        responses: {
          success: 'Network connection activated successfully!',
          error: 'Use nmcli con up to activate the network connection.',
          hint: 'Use nmcli con up to bring up the network connection.'
        }
      }
    ]
  },
  {
    id: 'file-management-test',
    name: 'File Management Test',
    description: 'Demonstrate your file and directory management skills under time pressure.',
    mode: 'test',
    difficulty: 'beginner',
    environmentType: 'standard-ssh',
    multiTerminal: false,
    terminals: ['workstation'],
    timeLimit: 15,
    steps: [
      {
        stepNumber: 1,
        targetTerminal: 'workstation',
        instruction: 'Create a directory structure: ~/exam/backup/logs',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'mkdir -p ~/exam/backup/logs',
            response: '[student@workstation ~]$ mkdir -p ~/exam/backup/logs\n[student@workstation ~]$'
          }
        ],
        responses: {
          success: 'Directory structure created successfully!',
          error: 'Incorrect command. The -p flag creates parent directories.',
          hint: 'Use mkdir -p to create nested directories in one command.'
        }
      },
      {
        stepNumber: 2,
        targetTerminal: 'workstation',
        instruction: 'Navigate to the exam directory',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'cd ~/exam',
            response: '[student@workstation ~]$ cd ~/exam\n[student@workstation ~/exam]$'
          }
        ],
        responses: {
          success: 'Successfully navigated to exam directory!',
          error: 'Use cd to change directories.',
          hint: 'Use cd ~/exam to navigate to the exam directory.'
        },
        nextPromptConfig: {
          user: 'student',
          host: 'workstation',
          directory: '~/exam',
          symbol: '$'
        }
      },
      {
        stepNumber: 3,
        targetTerminal: 'workstation',
        instruction: 'Create files: config.txt, data.csv, and notes.md',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'touch config.txt data.csv notes.md',
            response: '[student@workstation ~/exam]$ touch config.txt data.csv notes.md\n[student@workstation ~/exam]$'
          }
        ],
        responses: {
          success: 'Files created successfully!',
          error: 'Use touch to create multiple files at once.',
          hint: 'Use touch followed by multiple filenames separated by spaces.'
        }
      },
      {
        stepNumber: 4,
        targetTerminal: 'workstation',
        instruction: 'Copy all .txt files to the backup directory',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'cp *.txt backup/',
            response: '[student@workstation ~/exam]$ cp *.txt backup/\n[student@workstation ~/exam]$'
          }
        ],
        responses: {
          success: 'Files copied successfully!',
          error: 'Use wildcards (*) to match multiple files.',
          hint: 'Use cp *.txt backup/ to copy all txt files to the backup directory.'
        }
      },
      {
        stepNumber: 5,
        targetTerminal: 'workstation',
        instruction: 'List all files in the backup directory recursively',
        interactionType: 'STANDARD_CLI',
        expectedInputs: [
          {
            input: 'ls -R backup/',
            response: '[student@workstation ~/exam]$ ls -R backup/\nbackup/:\nconfig.txt  logs/\n\nbackup/logs/:\n[student@workstation ~/exam]$'
          }
        ],
        responses: {
          success: 'Directory listing completed successfully!',
          error: 'Use ls -R for recursive listing.',
          hint: 'Use ls -R backup/ to recursively list the contents of the backup directory.'
        }
      }
    ]
  }
];