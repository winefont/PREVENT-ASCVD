# PREVENT

Predicting Risk of Cardiovascular Disease Events (PREVENT) calculator.

## R Package Installation

### Manual Installation
1. Download the `AHAprevent_1.0.0.tar.gz` file from the "R" folder in the AHA-DS-Analytics/PREVENT repository.
2. Install the package in R: Tools > Install Packages > Install From Package Archive File  

### Package Help
The help file can be viewed on GitHub under "AHAprevent_Package_Help.md". You can also access help information after loading in the package by entering the following into the R console:

```{R}
?AHAprevent
```

<hr>


## STATA Package Installation
  
### Manual Installation
1. Download the `AHA_prevent_STATA.zip` file from the "STATA" folder in the AHA-DS-Analytics/PREVENT repository.  
2. Extract the zip file and store the "a" folder directly under the following directories<sup>*†</sup>:
    |     |      |
    |-----|------|
    | For Windows Users | `C:\User\...\ado\personal\` |
    | For Mac OS Users<sup>‡</sup> | `~/Library/Application Support/Stata/ado/personal/` | 

> <sup>*</sup>If you are having trouble finding these directories, launch STATA and type `sysdir` in the STATA console. You should always use your "personal" directory for storing these files.   
> 
> <sup>†</sup>If there is no "personal" directory, please create one inside of the "ado" directory.
> 
> <sup>‡</sup> For MacOS users, please use the user "Library" directory instead of the system "Library" directory. To find the user "Library" directory:  
> 1. In Finder: Go > Go to Folder (or Shift + Command)
> 2. Enter "~/Library"

### Package Contents
- 6 '.ado' files for five AHA_prevent prediction models.  
- 1 '.sthlp' file.  
- 4 '.dta' files. 

### Package Help
Please make sure to read the package instructions after installing the package by entering the following into the STATA console: 
```{STATA}
help aha_prevent
```
