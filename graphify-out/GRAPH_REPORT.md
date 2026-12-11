# Graph Report - Bogo Centrum  (2026-12-11)

## Corpus Check
- Large corpus: 171 files · ~778,764 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 959 nodes · 2166 edges · 52 communities (47 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- AI Chat & Map Components
- Runtime Dependencies
- Dashboard & Layout UI
- App Router & Home Page
- Package & Drizzle Config
- LLM & Forge Client
- Deployment & Design Docs
- OAuth & SDK Server
- Card & Aspect UI
- Badge & Button Groups
- Dialog & Pagination UI
- Input Group & Menubar
- Dev Dependencies
- Express Auth & Cookies
- Owner Notifications
- Vite & Platform Config
- TypeScript Config
- Browser Debug Collector
- Database Schema & Queries
- Context Menu UI
- Form Controls UI
- Google Maps Service
- Selection Controls UI
- Shadcn Component Aliases
- Carousel Component
- Image Generation & Storage
- Alert Dialog UI
- Dropdown Menu UI
- Auth Unit Tests
- Heartbeat Scheduler
- Chart Visualization UI
- Select Dropdown UI
- Client Entrypoint & tRPC
- Drawer Component
- Navigation Menu UI
- NPM Build Scripts
- Express Server Entrypoint
- Form Field Primitives
- Toggle Controls UI
- Voice Transcription Service
- Breadcrumb UI
- Empty State UI
- Data API & Storage Proxy
- Accordion UI
- Alert Banner UI
- Collapsible UI
- Hover Card UI
- Resizable Panels UI
- Platform Window Types
- Cookie Type Declarations

## God Nodes (most connected - your core abstractions)
1. `cn()` - 276 edges
2. `ComponentsShowcase()` - 130 edges
3. `react` - 59 edges
4. `lucide-react` - 26 edges
5. `Button()` - 23 edges
6. `DashboardLayoutContent()` - 20 edges
7. `compilerOptions` - 16 edges
8. `class-variance-authority` - 13 edges
9. `Separator()` - 12 edges
10. `ENV` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Google Fonts (DM Sans & Instrument Serif)` --semantically_similar_to--> `Editorial Precision Design Tokens (--navy, --teal, --paper, --mist, DM Sans, Instrument Serif)`  [INFERRED] [semantically similar]
  client/index.html → skill.md
- `startLogin()` --calls--> `encodeOAuthState()`  [EXTRACTED]
  client/src/const.ts → shared/const.ts
- `vitePluginPublicPlatformConfig()` --calls--> `publicPlatformScript()`  [EXTRACTED]
  vite.config.ts → server/_core/publicConfig.ts
- `Relative Platform Config Script (./api/platform/config.js)` --conceptually_related_to--> `Deploy to GitHub Pages Workflow`  [INFERRED]
  client/index.html → .github/workflows/deploy.yml
- `GitHub Pages Static Build Job (Node 20, npm run build:static, dist/public)` --shares_data_with--> `dist/public Build Output Directory`  [INFERRED]
  .github/workflows/deploy.yml → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **GitHub Pages Static Deployment Pipeline** — github_workflows_deploy_workflow, github_workflows_deploy_build_job, github_workflows_deploy_deploy_job, github_workflows_deploy_github_pages_env, readme_dist_public, client_index_platform_config [INFERRED 0.85]
- **Bogo City Centrum Interactive Leasing & Map System** — todo_landing_page, todo_visual_system, todo_brand_directory, todo_2d_map, todo_admin_studio, todo_leasing_flow [EXTRACTED 1.00]
- **BaiNest App Design & Local-First Engineering Standards** — skill_bainest_blueprint, skill_frontend_stack, skill_local_first_storage, skill_typography_tokens, skill_image_uploader, skill_capacitor_android, skill_ui_ux_constraints, skill_sync_safeguards [EXTRACTED 1.00]

## Communities (52 total, 5 thin omitted)

### Community 0 - "AI Chat & Map Components"
Cohesion: 0.07
Nodes (50): AIChatBox(), AIChatBoxProps, ManusDialog(), ManusDialogProps, loadMapScript(), MapView(), MapViewProps, Window (+42 more)

### Community 1 - "Runtime Dependencies"
Cohesion: 0.03
Nodes (65): dependencies, @aws-sdk/client-s3, @aws-sdk/s3-request-presigner, axios, class-variance-authority, clsx, cmdk, cookie (+57 more)

### Community 2 - "Dashboard & Layout UI"
Cohesion: 0.07
Nodes (54): DashboardLayout(), DashboardLayoutContent(), DashboardLayoutContentProps, menuItems, DashboardLayoutSkeleton(), Avatar(), AvatarFallback(), DropdownMenu() (+46 more)

### Community 3 - "App Router & Home Page"
Cohesion: 0.06
Nodes (36): App(), Router(), ErrorBoundary, Props, State, Card(), CardContent(), Toaster() (+28 more)

### Community 4 - "Package & Drizzle Config"
Cohesion: 0.05
Nodes (39): license, name, packageManager, type, version, add, autoprefixer, @aws-sdk/client-s3 (+31 more)

### Community 5 - "LLM & Forge Client"
Cohesion: 0.08
Nodes (34): assertApiKey(), computeBackoffDelay(), ensureArray(), FetchInit, fetchWithBackoff(), FileContent, ImageContent, invokeLLM() (+26 more)

### Community 6 - "Deployment & Design Docs"
Cohesion: 0.07
Nodes (34): Favicon & Apple Touch Icon (./favicon.png?v=3), Google Fonts (DM Sans & Instrument Serif), Client HTML Entrypoint (client/index.html), Frontend Module Entrypoint (/src/main.tsx), Relative Platform Config Script (./api/platform/config.js), GitHub Pages Static Build Job (Node 20, npm run build:static, dist/public), GitHub Pages Deploy Job (actions/deploy-pages@v4), GITHUB_PAGES=true Environment Flag (+26 more)

### Community 7 - "OAuth & SDK Server"
Cohesion: 0.10
Nodes (14): buildCronUser(), isNonEmptyString(), OAuthService, SDKServer, AuthorizeRequest, AuthorizeResponse, CanAccessRequest, CanAccessResponse (+6 more)

### Community 8 - "Card & Aspect UI"
Cohesion: 0.11
Nodes (22): Message, AspectRatio(), CardAction(), CardDescription(), CardFooter(), CardHeader(), CardTitle(), Progress() (+14 more)

### Community 9 - "Badge & Button Groups"
Cohesion: 0.11
Nodes (23): Badge(), badgeVariants, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, FieldSeparator(), Item() (+15 more)

### Community 10 - "Dialog & Pagination UI"
Cohesion: 0.12
Nodes (21): AvatarImage(), DialogTrigger(), Pagination(), PaginationContent(), PaginationEllipsis(), PaginationItem(), PaginationLink(), PaginationLinkProps (+13 more)

### Community 11 - "Input Group & Menubar"
Cohesion: 0.13
Nodes (19): InputGroup(), InputGroupText(), Kbd(), KbdGroup(), Menubar(), MenubarCheckboxItem(), MenubarContent(), MenubarItem() (+11 more)

### Community 12 - "Dev Dependencies"
Cohesion: 0.08
Nodes (24): devDependencies, add, autoprefixer, @builder.io/vite-plugin-jsx-loc, cross-env, drizzle-kit, esbuild, pnpm (+16 more)

### Community 13 - "Express Auth & Cookies"
Cohesion: 0.18
Nodes (16): axios, cookie, express, jose, getSessionCookieOptions(), getQueryParam(), registerOAuthRoutes(), AuthenticatedUser (+8 more)

### Community 14 - "Owner Notifications"
Cohesion: 0.15
Nodes (17): superjson, zod, buildEndpointUrl(), isNonEmptyString(), NotificationPayload, notifyOwner(), trimValue(), validatePayload() (+9 more)

### Community 15 - "Vite & Platform Config"
Cohesion: 0.14
Nodes (13): @builder.io/vite-plugin-jsx-loc, @tailwindcss/vite, @vitejs/plugin-react, publicPlatformConfig(), publicPlatformScript(), ensureLogDir(), LOG_DIR, LogSource (+5 more)

### Community 16 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, baseUrl, esModuleInterop, incremental, jsx, lib, module (+11 more)

### Community 17 - "Browser Debug Collector"
Cohesion: 0.20
Nodes (17): captureEarlyConsoleError(), captureEarlyError(), compactText(), describeElement(), elText(), formatArg(), formatArgs(), getInputValueSafe() (+9 more)

### Community 18 - "Database Schema & Queries"
Cohesion: 0.16
Nodes (11): InsertUser, users, drizzle-orm, getDb(), getUserByOpenId(), upsertUser(), BadRequestError(), ForbiddenError() (+3 more)

### Community 19 - "Context Menu UI"
Cohesion: 0.12
Nodes (12): ContextMenu(), ContextMenuCheckboxItem(), ContextMenuContent(), ContextMenuItem(), ContextMenuLabel(), ContextMenuRadioItem(), ContextMenuSeparator(), ContextMenuShortcut() (+4 more)

### Community 20 - "Form Controls UI"
Cohesion: 0.17
Nodes (14): FieldLabel(), FormControl(), FormDescription(), FormFieldContext, FormFieldContextValue, FormItem(), FormItemContext, FormItemContextValue (+6 more)

### Community 21 - "Google Maps Service"
Cohesion: 0.12
Nodes (16): DirectionsResult, DistanceMatrixResult, ElevationResult, GeocodingResult, getMapsConfig(), LatLng, makeRequest(), MapsConfig (+8 more)

### Community 22 - "Selection Controls UI"
Cohesion: 0.12
Nodes (11): Checkbox(), InputOTP(), InputOTPGroup(), InputOTPSlot(), RadioGroup(), RadioGroupItem(), Spinner(), input-otp (+3 more)

### Community 23 - "Shadcn Component Aliases"
Cohesion: 0.12
Nodes (15): aliases, components, hooks, lib, ui, utils, rsc, $schema (+7 more)

### Community 24 - "Carousel Component"
Cohesion: 0.17
Nodes (14): Carousel(), CarouselApi, CarouselContent(), CarouselContext, CarouselContextProps, CarouselItem(), CarouselNext(), CarouselOptions (+6 more)

### Community 25 - "Image Generation & Storage"
Cohesion: 0.23
Nodes (11): generateImage(), GenerateImageOptions, GenerateImageResponse, ImageModelInfo, ListImageModelsResponse, appendHashSuffix(), getForgeConfig(), normalizeKey() (+3 more)

### Community 26 - "Alert Dialog UI"
Cohesion: 0.18
Nodes (10): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay(), AlertDialogPortal() (+2 more)

### Community 27 - "Dropdown Menu UI"
Cohesion: 0.15
Nodes (8): DropdownMenuCheckboxItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut(), DropdownMenuSubContent(), DropdownMenuSubTrigger(), @radix-ui/react-dropdown-menu

### Community 28 - "Auth Unit Tests"
Cohesion: 0.17
Nodes (8): User, @trpc/server, vitest, AuthenticatedUser, CookieCall, TrpcContext, sdk, templateRoot

### Community 29 - "Heartbeat Scheduler"
Cohesion: 0.28
Nodes (12): buildEndpoint(), callForge(), createHeartbeatJob(), deleteHeartbeatJob(), HeartbeatJob, HeartbeatJobInfo, HeartbeatJobUpdate, listHeartbeatJobs() (+4 more)

### Community 30 - "Chart Visualization UI"
Cohesion: 0.24
Nodes (11): ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartStyle(), ChartTooltipContent(), getPayloadConfigFromPayload() (+3 more)

### Community 31 - "Select Dropdown UI"
Cohesion: 0.20
Nodes (10): Select(), SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), SelectTrigger() (+2 more)

### Community 32 - "Client Entrypoint & tRPC"
Cohesion: 0.18
Nodes (9): trpc, queryClient, redirectToLoginIfUnauthorized(), trpcClient, react-dom, @tanstack/react-query, @trpc/client, @trpc/react-query (+1 more)

### Community 33 - "Drawer Component"
Cohesion: 0.22
Nodes (10): Drawer(), DrawerClose(), DrawerContent(), DrawerDescription(), DrawerFooter(), DrawerHeader(), DrawerOverlay(), DrawerPortal() (+2 more)

### Community 34 - "Navigation Menu UI"
Cohesion: 0.22
Nodes (10): NavigationMenu(), NavigationMenuContent(), NavigationMenuIndicator(), NavigationMenuItem(), NavigationMenuLink(), NavigationMenuList(), NavigationMenuTrigger(), navigationMenuTriggerStyle (+2 more)

### Community 35 - "NPM Build Scripts"
Cohesion: 0.18
Nodes (11): scripts, build, build:static, check, db:migrate, db:push, dev, dev:static (+3 more)

### Community 36 - "Express Server Entrypoint"
Cohesion: 0.29
Nodes (7): dotenv, nanoid, vite, createContext(), startServer(), serveStatic(), setupVite()

### Community 37 - "Form Field Primitives"
Cohesion: 0.22
Nodes (9): Field(), FieldContent(), FieldDescription(), FieldError(), FieldGroup(), FieldLegend(), FieldSet(), FieldTitle() (+1 more)

### Community 38 - "Toggle Controls UI"
Cohesion: 0.31
Nodes (7): ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, @radix-ui/react-toggle, @radix-ui/react-toggle-group

### Community 39 - "Voice Transcription Service"
Cohesion: 0.28
Nodes (8): getFileExtension(), getLanguageName(), transcribeAudio(), TranscribeOptions, TranscriptionError, TranscriptionResponse, WhisperResponse, WhisperSegment

### Community 40 - "Breadcrumb UI"
Cohesion: 0.25
Nodes (7): Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator()

### Community 41 - "Empty State UI"
Cohesion: 0.29
Nodes (7): Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle()

### Community 43 - "Accordion UI"
Cohesion: 0.33
Nodes (5): Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), @radix-ui/react-accordion

### Community 44 - "Alert Banner UI"
Cohesion: 0.50
Nodes (4): Alert(), AlertDescription(), AlertTitle(), alertVariants

### Community 45 - "Collapsible UI"
Cohesion: 0.40
Nodes (4): Collapsible(), CollapsibleContent(), CollapsibleTrigger(), @radix-ui/react-collapsible

### Community 46 - "Hover Card UI"
Cohesion: 0.40
Nodes (4): HoverCard(), HoverCardContent(), HoverCardTrigger(), @radix-ui/react-hover-card

### Community 47 - "Resizable Panels UI"
Cohesion: 0.40
Nodes (4): ResizableHandle(), ResizablePanel(), ResizablePanelGroup(), react-resizable-panels

## Knowledge Gaps
- **40 isolated node(s):** `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`, `@hookform/resolvers`, `framer-motion`, `mysql2` (+35 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 339 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AI Chat & Map Components` to `Dashboard & Layout UI`, `App Router & Home Page`, `Package & Drizzle Config`, `Card & Aspect UI`, `Badge & Button Groups`, `Dialog & Pagination UI`, `Input Group & Menubar`, `Context Menu UI`, `Form Controls UI`, `Selection Controls UI`, `Carousel Component`, `Alert Dialog UI`, `Dropdown Menu UI`, `Chart Visualization UI`, `Select Dropdown UI`, `Drawer Component`, `Navigation Menu UI`, `Form Field Primitives`, `Toggle Controls UI`, `Breadcrumb UI`, `Accordion UI`, `Alert Banner UI`, `Hover Card UI`, `Resizable Panels UI`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **What connects `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`, `@hookform/resolvers` to the rest of the system?**
  _40 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AI Chat & Map Components` be split into smaller, more focused modules?**
  _Cohesion score 0.07163461538461538 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `Input Group & Menubar` to `AI Chat & Map Components`, `Dashboard & Layout UI`, `App Router & Home Page`, `Card & Aspect UI`, `Badge & Button Groups`, `Dialog & Pagination UI`, `Context Menu UI`, `Form Controls UI`, `Selection Controls UI`, `Carousel Component`, `Alert Dialog UI`, `Dropdown Menu UI`, `Chart Visualization UI`, `Select Dropdown UI`, `Drawer Component`, `Navigation Menu UI`, `Form Field Primitives`, `Toggle Controls UI`, `Breadcrumb UI`, `Empty State UI`, `Accordion UI`, `Alert Banner UI`, `Hover Card UI`, `Resizable Panels UI`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Should `Runtime Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.03076923076923077 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `Runtime Dependencies` to `Package & Drizzle Config`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `Dashboard & Layout UI` be split into smaller, more focused modules?**
  _Cohesion score 0.06845238095238096 - nodes in this community are weakly interconnected._