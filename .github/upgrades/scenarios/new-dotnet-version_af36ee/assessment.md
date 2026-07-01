# Projects and dependencies analysis

This document provides a comprehensive overview of the projects and their dependencies in the context of upgrading to .NETCoreApp,Version=v10.0.

## Table of Contents

- [Executive Summary](#executive-Summary)
  - [Highlevel Metrics](#highlevel-metrics)
  - [Projects Compatibility](#projects-compatibility)
  - [Package Compatibility](#package-compatibility)
  - [API Compatibility](#api-compatibility)
- [Aggregate NuGet packages details](#aggregate-nuget-packages-details)
- [Top API Migration Challenges](#top-api-migration-challenges)
  - [Technologies and Features](#technologies-and-features)
  - [Most Frequent API Issues](#most-frequent-api-issues)
- [Projects Relationship Graph](#projects-relationship-graph)
- [Project Details](#project-details)

  - [%USERPROFILE%\source\repos\ZLib\source\zlib.net.csproj](#%userprofile%sourcereposzlibsourcezlibnetcsproj)
  - [DotNetCoreAngularDrawingBoard\DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj)
  - [ZLibTests\ZLibTests.csproj](#zlibtestszlibtestscsproj)


## Executive Summary

### Highlevel Metrics

| Metric | Count | Status |
| :--- | :---: | :--- |
| Total Projects | 3 | All require upgrade |
| Total NuGet Packages | 16 | 8 need upgrade |
| Total Code Files | 32 |  |
| Total Code Files with Incidents | 7 |  |
| Total Lines of Code | 9447 |  |
| Total Number of Issues | 118 |  |
| Estimated LOC to modify | 94+ | at least 1.0% of codebase |

### Projects Compatibility

| Project | Target Framework | Difficulty | Package Issues | API Issues | Est. LOC Impact | Description |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [%USERPROFILE%\source\repos\ZLib\source\zlib.net.csproj](#%userprofile%sourcereposzlibsourcezlibnetcsproj) | net48 | 🟢 Low | 0 | 0 |  | ClassicClassLibrary, Sdk Style = False |
| [DotNetCoreAngularDrawingBoard\DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | netcoreapp2.0 | 🟢 Low | 19 | 25 | 25+ | AspNetCore, Sdk Style = True |
| [ZLibTests\ZLibTests.csproj](#zlibtestszlibtestscsproj) | netcoreapp2.0 | 🟢 Low | 1 | 69 | 69+ | DotNetCoreApp, Sdk Style = True |

### Package Compatibility

| Status | Count | Percentage |
| :--- | :---: | :---: |
| ✅ Compatible | 8 | 50.0% |
| ⚠️ Incompatible | 2 | 12.5% |
| 🔄 Upgrade Recommended | 6 | 37.5% |
| ***Total NuGet Packages*** | ***16*** | ***100%*** |

### API Compatibility

| Category | Count | Impact |
| :--- | :---: | :--- |
| 🔴 Binary Incompatible | 3 | High - Require code changes |
| 🟡 Source Incompatible | 90 | Medium - Needs re-compilation and potential conflicting API error fixing |
| 🔵 Behavioral change | 1 | Low - Behavioral changes that may require testing at runtime |
| ✅ Compatible | 5237 |  |
| ***Total APIs Analyzed*** | ***5331*** |  |

## Aggregate NuGet packages details

| Package | Current Version | Suggested Version | Projects | Description |
| :--- | :---: | :---: | :--- | :--- |
| Microsoft.ApplicationInsights.AspNetCore | 2.2.1 |  | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | ⚠️NuGet package is deprecated |
| Microsoft.AspNetCore | 2.0.2 |  | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package functionality is included with framework reference |
| Microsoft.AspNetCore.Mvc | 2.0.3 |  | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package functionality is included with framework reference |
| Microsoft.AspNetCore.StaticFiles | 2.0.2 |  | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package functionality is included with framework reference |
| Microsoft.EntityFrameworkCore.Design | 2.0.2 | 10.0.5 | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package upgrade is recommended |
| Microsoft.EntityFrameworkCore.SqlServer | 2.0.2 | 10.0.5 | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package upgrade is recommended |
| Microsoft.EntityFrameworkCore.SqlServer.Design | 1.1.5 |  | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | ⚠️NuGet package is deprecated |
| Microsoft.EntityFrameworkCore.Tools | 2.0.2 | 10.0.5 | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package upgrade is recommended |
| Microsoft.Extensions.Logging.Debug | 2.0.1 | 10.0.5 | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package upgrade is recommended |
| Microsoft.NET.Test.Sdk | 15.9.0 |  | [ZLibTests.csproj](#zlibtestszlibtestscsproj) | ✅Compatible |
| Microsoft.NETCore.App |  |  | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj)<br/>[ZLibTests.csproj](#zlibtestszlibtestscsproj) | ✅Compatible |
| Microsoft.VisualStudio.Web.BrowserLink | 2.0.2 |  | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package functionality is included with framework reference |
| Microsoft.VisualStudio.Web.CodeGeneration.Design | 2.0.3 | 10.0.2 | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj) | NuGet package upgrade is recommended |
| MSTest.TestAdapter | 1.4.0 |  | [ZLibTests.csproj](#zlibtestszlibtestscsproj) | ✅Compatible |
| MSTest.TestFramework | 1.4.0 |  | [ZLibTests.csproj](#zlibtestszlibtestscsproj) | ✅Compatible |
| System.Drawing.Common | 4.7.2 | 10.0.5 | [DotNetCoreDrawingBoard.csproj](#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj)<br/>[ZLibTests.csproj](#zlibtestszlibtestscsproj) | NuGet package upgrade is recommended |

## Top API Migration Challenges

### Technologies and Features

| Technology | Issues | Percentage | Migration Path |
| :--- | :---: | :---: | :--- |
| GDI+ / System.Drawing | 83 | 88.3% | System.Drawing APIs for 2D graphics, imaging, and printing that are available via NuGet package System.Drawing.Common. Note: Not recommended for server scenarios due to Windows dependencies; consider cross-platform alternatives like SkiaSharp or ImageSharp for new code. |

### Most Frequent API Issues

| API | Count | Percentage | Category |
| :--- | :---: | :---: | :--- |
| T:System.Drawing.Bitmap | 14 | 14.9% | Source Incompatible |
| P:System.Drawing.Image.Height | 12 | 12.8% | Source Incompatible |
| P:System.Drawing.Image.Width | 11 | 11.7% | Source Incompatible |
| M:System.Drawing.Bitmap.SetPixel(System.Int32,System.Int32,System.Drawing.Color) | 6 | 6.4% | Source Incompatible |
| M:System.Drawing.Bitmap.#ctor(System.Int32,System.Int32) | 6 | 6.4% | Source Incompatible |
| M:System.Drawing.Bitmap.GetPixel(System.Int32,System.Int32) | 5 | 5.3% | Source Incompatible |
| M:System.Drawing.Bitmap.#ctor(System.String) | 5 | 5.3% | Source Incompatible |
| T:System.Drawing.Imaging.ImageFormat | 4 | 4.3% | Source Incompatible |
| M:System.Drawing.Image.Save(System.String) | 4 | 4.3% | Source Incompatible |
| T:Microsoft.AspNetCore.Hosting.IHostingEnvironment | 3 | 3.2% | Source Incompatible |
| T:System.Drawing.Drawing2D.InterpolationMode | 3 | 3.2% | Source Incompatible |
| P:System.Drawing.Imaging.ImageFormat.Png | 2 | 2.1% | Source Incompatible |
| M:System.Drawing.Image.Save(System.String,System.Drawing.Imaging.ImageFormat) | 2 | 2.1% | Source Incompatible |
| T:System.Drawing.Graphics | 2 | 2.1% | Source Incompatible |
| M:System.Drawing.Bitmap.#ctor(System.IO.Stream,System.Boolean) | 1 | 1.1% | Source Incompatible |
| T:Microsoft.AspNetCore.Hosting.WebHostBuilder | 1 | 1.1% | Source Incompatible |
| T:Microsoft.AspNetCore.Hosting.IWebHost | 1 | 1.1% | Source Incompatible |
| M:Microsoft.AspNetCore.Builder.ExceptionHandlerExtensions.UseExceptionHandler(Microsoft.AspNetCore.Builder.IApplicationBuilder,System.String) | 1 | 1.1% | Behavioral Change |
| M:Microsoft.Extensions.Logging.DebugLoggerFactoryExtensions.AddDebug(Microsoft.Extensions.Logging.ILoggerFactory) | 1 | 1.1% | Source Incompatible |
| M:Microsoft.Extensions.Logging.ConsoleLoggerExtensions.AddConsole(Microsoft.Extensions.Logging.ILoggerFactory,Microsoft.Extensions.Configuration.IConfiguration) | 1 | 1.1% | Source Incompatible |
| P:Microsoft.AspNetCore.Mvc.MvcJsonOptions.SerializerSettings | 1 | 1.1% | Binary Incompatible |
| T:Microsoft.Extensions.DependencyInjection.MvcJsonMvcBuilderExtensions | 1 | 1.1% | Binary Incompatible |
| M:Microsoft.Extensions.DependencyInjection.MvcJsonMvcBuilderExtensions.AddJsonOptions(Microsoft.Extensions.DependencyInjection.IMvcBuilder,System.Action{Microsoft.AspNetCore.Mvc.MvcJsonOptions}) | 1 | 1.1% | Binary Incompatible |
| T:System.Drawing.Image | 1 | 1.1% | Source Incompatible |
| P:System.Drawing.Image.Size | 1 | 1.1% | Source Incompatible |
| M:System.Drawing.Graphics.DrawImage(System.Drawing.Image,System.Drawing.Rectangle) | 1 | 1.1% | Source Incompatible |
| F:System.Drawing.Drawing2D.InterpolationMode.Bicubic | 1 | 1.1% | Source Incompatible |
| P:System.Drawing.Graphics.InterpolationMode | 1 | 1.1% | Source Incompatible |
| M:System.Drawing.Graphics.FromImage(System.Drawing.Image) | 1 | 1.1% | Source Incompatible |

## Projects Relationship Graph

Legend:
📦 SDK-style project
⚙️ Classic project

```mermaid
flowchart LR
    P1["<b>📦&nbsp;DotNetCoreDrawingBoard.csproj</b><br/><small>netcoreapp2.0</small>"]
    P2["<b>📦&nbsp;ZLibTests.csproj</b><br/><small>netcoreapp2.0</small>"]
    P1 --> P3
    P2 --> P3
    click P1 "#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj"
    click P2 "#zlibtestszlibtestscsproj"

```

## Project Details

<a id="dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj"></a>
### DotNetCoreAngularDrawingBoard\DotNetCoreDrawingBoard.csproj

#### Project Info

- **Current Target Framework:** netcoreapp2.0
- **Proposed Target Framework:** net10.0
- **SDK-style**: True
- **Project Kind:** AspNetCore
- **Dependencies**: 1
- **Dependants**: 0
- **Number of Files**: 162
- **Number of Files with Incidents**: 4
- **Lines of Code**: 1089
- **Estimated LOC to modify**: 25+ (at least 2.3% of the project)

#### Dependency Graph

Legend:
📦 SDK-style project
⚙️ Classic project

```mermaid
flowchart TB
    subgraph current["DotNetCoreDrawingBoard.csproj"]
        MAIN["<b>📦&nbsp;DotNetCoreDrawingBoard.csproj</b><br/><small>netcoreapp2.0</small>"]
        click MAIN "#dotnetcoreangulardrawingboarddotnetcoredrawingboardcsproj"
    end
    subgraph downstream["Dependencies (1"]
    end
    MAIN --> P3

```

### API Compatibility

| Category | Count | Impact |
| :--- | :---: | :--- |
| 🔴 Binary Incompatible | 3 | High - Require code changes |
| 🟡 Source Incompatible | 21 | Medium - Needs re-compilation and potential conflicting API error fixing |
| 🔵 Behavioral change | 1 | Low - Behavioral changes that may require testing at runtime |
| ✅ Compatible | 566 |  |
| ***Total APIs Analyzed*** | ***591*** |  |

#### Project Technologies and Features

| Technology | Issues | Percentage | Migration Path |
| :--- | :---: | :---: | :--- |
| GDI+ / System.Drawing | 14 | 56.0% | System.Drawing APIs for 2D graphics, imaging, and printing that are available via NuGet package System.Drawing.Common. Note: Not recommended for server scenarios due to Windows dependencies; consider cross-platform alternatives like SkiaSharp or ImageSharp for new code. |

<a id="zlibtestszlibtestscsproj"></a>
### ZLibTests\ZLibTests.csproj

#### Project Info

- **Current Target Framework:** netcoreapp2.0
- **Proposed Target Framework:** net10.0
- **SDK-style**: True
- **Project Kind:** DotNetCoreApp
- **Dependencies**: 1
- **Dependants**: 0
- **Number of Files**: 4
- **Number of Files with Incidents**: 2
- **Lines of Code**: 1015
- **Estimated LOC to modify**: 69+ (at least 6.8% of the project)

#### Dependency Graph

Legend:
📦 SDK-style project
⚙️ Classic project

```mermaid
flowchart TB
    subgraph current["ZLibTests.csproj"]
        MAIN["<b>📦&nbsp;ZLibTests.csproj</b><br/><small>netcoreapp2.0</small>"]
        click MAIN "#zlibtestszlibtestscsproj"
    end
    subgraph downstream["Dependencies (1"]
    end
    MAIN --> P3

```

### API Compatibility

| Category | Count | Impact |
| :--- | :---: | :--- |
| 🔴 Binary Incompatible | 0 | High - Require code changes |
| 🟡 Source Incompatible | 69 | Medium - Needs re-compilation and potential conflicting API error fixing |
| 🔵 Behavioral change | 0 | Low - Behavioral changes that may require testing at runtime |
| ✅ Compatible | 437 |  |
| ***Total APIs Analyzed*** | ***506*** |  |

#### Project Technologies and Features

| Technology | Issues | Percentage | Migration Path |
| :--- | :---: | :---: | :--- |
| GDI+ / System.Drawing | 69 | 100.0% | System.Drawing APIs for 2D graphics, imaging, and printing that are available via NuGet package System.Drawing.Common. Note: Not recommended for server scenarios due to Windows dependencies; consider cross-platform alternatives like SkiaSharp or ImageSharp for new code. |

