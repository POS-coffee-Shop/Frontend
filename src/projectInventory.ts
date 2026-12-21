export type InventoryNode = {
  files?: string[]
  folders?: Record<string, InventoryNode>
}

export const projectInventory: InventoryNode = {
  files: [
    '.env',
    '.gitignore',
    'env.d.ts',
    'index.html',
    'package-lock.json',
    'package.json',
    'README.md',
    'tsconfig.app.json',
    'tsconfig.json',
    'tsconfig.node.json',
    'vite.config.ts',
  ],
  folders: {
    public: {
      files: ['favicon.ico'],
    },
    src: {
      files: ['App.vue', 'inventoryData.ts', 'main.ts', 'projectInventory.ts'],
      folders: {
        assets: {
          files: ['main.css'],
        },
        Auth: {
          files: ['AuthLayout.vue', 'login.vue', 'Register.vue'],
        },
        categories: {
          files: ['categoriesApi.ts', 'CategoryManagementPage.vue'],
          folders: {
            components: {
              folders: {
                layout: {
                  files: ['CategoryLayout.vue', 'Sidebar.vue', 'Topbar.vue'],
                },
                modals: {
                  files: [
                    'AddCategoryModal.vue',
                    'DeleteCategoryModal.vue',
                    'EditCategoryModal.vue',
                  ],
                },
                stats: {
                  files: ['CategoryStatsRow.vue'],
                },
                table: {
                  files: ['MenuCategoriesTable.vue', 'MenuCategoryRow.vue'],
                },
              },
            },
            hooks: {
              files: ['useCategories.ts'],
            },
            pages: {
              files: ['AddCategoryPage.vue', 'DeleteCategoryPage.vue', 'EditCategoryPage.vue'],
            },
            types: {
              files: ['category.ts'],
            },
          },
        },
        components: {
          files: ['adminHeader.vue', 'adminLayout.vue', 'adminSidebar.vue'],
        },
        pages: {
          files: [
            'DashboardPage.vue',
            'InventoryPage.vue',
            'InventoryUpdatePage.vue',
            'PosPage.vue',
            'ProductsPage.vue',
            'ReportsPage.vue',
            'SalesHistoryPage.vue',
            'SettingsPage.vue',
            'UsersPage.vue',
          ],
        },
        router: {
          files: ['index.ts'],
        },
        services: {
          files: ['authApi.ts'],
        },
      },
    },
  },
}

export function flattenInventory(
  node: InventoryNode,
  folder = '',
): string[] {
  const currentFolder = folder ? `${folder}/` : ''
  const files = (node.files ?? []).map((file) => `${currentFolder}${file}`)

  const nestedFiles = Object.entries(node.folders ?? {}).flatMap(
    ([name, child]) => flattenInventory(child, `${currentFolder}${name}`),
  )

  return [...files, ...nestedFiles]
}

export const projectInventoryFiles = flattenInventory(projectInventory)
