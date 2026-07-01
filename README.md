## Overview
DrawingView is a Razor Pages web application for creating drawings. It is implemented as an ASP.NET-based web project (Razor Pages) and intended to run under modern .NET (project contains targets for .NET 10).

## Key features
- Razor Pages UI for creating drawings
- Support for drawing on existing images by dropping images on the view
- Support for downloading drawings

## Requirements
- Visual Studio 2022/2026 or later (Community/Professional/Enterprise)
- .NET SDK 10.x for the modern projects (install from https://dotnet.microsoft.com)

## Quick start (Visual Studio)
1. Open the solution (.sln file) in Visual Studio.
2. Restore NuGet packages (Visual Studio does this automatically on open or via Build -> Restore NuGet Packages).
3. Set the web project (DrawingView) as the startup project.
4. Run (F5) using IIS Express or the selected profile.

## Quick start (CLI)
1. Open a terminal in the solution directory:
   dotnet restore
   dotnet build
2. To run the Razor Pages project (if it targets .NET 10):
   dotnet run --project ./src/DrawingView/DrawingView.csproj

## Developing
- Follow standard Razor Pages patterns for page models and views.
- Keep client-side code under wwwroot.
- If you add new NuGet packages, prefer stable releases.

## Contributing
Use the best coding practices and standards. Request a PR for the code merge.

## Contact
For repository-specific questions, open an issue or contact the maintainers via your normal repository workflow.