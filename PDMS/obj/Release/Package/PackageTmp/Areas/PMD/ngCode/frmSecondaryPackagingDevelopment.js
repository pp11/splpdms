app.controller("SecondaryPackagingDevelopmentCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(133);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.isDisable = false;
    var index = null;

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SecondaryPackagingDevelopment/GetProjectList",
        }).then(function (response) {
            if (response.data != "") {
                $('#ProjectListModal').modal('show');
                $scope.gridProjectListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }
    var columnProjectList = [
        { name: 'ProjectNo', displayName: "Project No", width: 180 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 500 },
        { name: 'DosageName', displayName: "Dosage Form", width: 200 }
    ];
    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };
    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickProject(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickProject = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $('#ProjectListModal').modal('hide');
    };

    //Save Data
    $scope.SaveData = function () {
        var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

        if ($scope.PackagingReceiveDate == undefined || $scope.PackagingReceiveDate == "") {
            var cPackagingReceiveDate = '';
        } else {
            var packagingReceiveDate = new Date($scope.PackagingReceiveDate.split("/").reverse().join("-"));
            var cPackagingReceiveDate = (packagingReceiveDate.getMonth() + 1) + '/' + packagingReceiveDate.getDate() + '/' + packagingReceiveDate.getFullYear();

            var prdate = new Date(packagingReceiveDate.getFullYear(), packagingReceiveDate.getMonth(), packagingReceiveDate.getDate());
            if (prdate > todayDate) {
                toastr.warning("Packaging receive date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.ArtWorkReceiveDate == undefined || $scope.ArtWorkReceiveDate == "") {
            var cArtWorkReceiveDate = '';
        } else {
            var artWorkReceiveDate = new Date($scope.ArtWorkReceiveDate.split("/").reverse().join("-"));
            var cArtWorkReceiveDate = (artWorkReceiveDate.getMonth() + 1) + '/' + artWorkReceiveDate.getDate() + '/' + artWorkReceiveDate.getFullYear();

            var awrdate = new Date(artWorkReceiveDate.getFullYear(), artWorkReceiveDate.getMonth(), artWorkReceiveDate.getDate());
            if (awrdate > todayDate) {
                toastr.warning("Artwork receive date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.FdArtWorkApprovalDate == undefined || $scope.FdArtWorkApprovalDate == "") {
            var cAFdArtWorkApprovalDate = '';
        } else {
            var fdArtWorkApprovalDate = new Date($scope.FdArtWorkApprovalDate.split("/").reverse().join("-"));
            var cAFdArtWorkApprovalDate = (fdArtWorkApprovalDate.getMonth() + 1) + '/' + fdArtWorkApprovalDate.getDate() + '/' + fdArtWorkApprovalDate.getFullYear();

            var fdawadate = new Date(fdArtWorkApprovalDate.getFullYear(), fdArtWorkApprovalDate.getMonth(), fdArtWorkApprovalDate.getDate());
            if (fdawadate > todayDate) {
                toastr.warning(" FD artwork approval date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.RaArtWorkApprovalDate == undefined || $scope.RaArtWorkApprovalDate == "") {
            var cRaArtWorkApprovalDate = '';
        } else {
            var raArtWorkApprovalDate = new Date($scope.RaArtWorkApprovalDate.split("/").reverse().join("-"));
            var cRaArtWorkApprovalDate = (raArtWorkApprovalDate.getMonth() + 1) + '/' + raArtWorkApprovalDate.getDate() + '/' + raArtWorkApprovalDate.getFullYear();

            var raawadate = new Date(raArtWorkApprovalDate.getFullYear(), raArtWorkApprovalDate.getMonth(), raArtWorkApprovalDate.getDate());
            if (raawadate > todayDate) {
                toastr.warning(" RA artwork approval date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.ProdArtWorkApprovalDate == undefined || $scope.ProdArtWorkApprovalDate == "") {
            var cProdArtWorkApprovalDate = '';
        } else {
            var prodArtWorkApprovalDate = new Date($scope.ProdArtWorkApprovalDate.split("/").reverse().join("-"));
            var cProdArtWorkApprovalDate = (prodArtWorkApprovalDate.getMonth() + 1) + '/' + prodArtWorkApprovalDate.getDate() + '/' + prodArtWorkApprovalDate.getFullYear();

            var pawadate = new Date(prodArtWorkApprovalDate.getFullYear(), prodArtWorkApprovalDate.getMonth(), prodArtWorkApprovalDate.getDate());
            if (pawadate > todayDate) {
                toastr.warning(" Production artwork approval date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.FdMachineProofApprovalDate == undefined || $scope.FdMachineProofApprovalDate == "") {
            var cFdMachineProofApprovalDate = '';
        } else {
            var fdMachineProofApprovalDate = new Date($scope.FdMachineProofApprovalDate.split("/").reverse().join("-"));
            var cFdMachineProofApprovalDate = (fdMachineProofApprovalDate.getMonth() + 1) + '/' + fdMachineProofApprovalDate.getDate() + '/' + fdMachineProofApprovalDate.getFullYear();

            var fdmpadate = new Date(fdMachineProofApprovalDate.getFullYear(), fdMachineProofApprovalDate.getMonth(), fdMachineProofApprovalDate.getDate());
            if (fdmpadate > todayDate) {
                toastr.warning(" FD machine proof approval date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.RaMachineProofApprovalDate == undefined || $scope.RaMachineProofApprovalDate == "") {
            var cRaMachineProofApprovalDate = '';
        } else {
            var raMachineProofApprovalDate = new Date($scope.RaMachineProofApprovalDate.split("/").reverse().join("-"));
            var cRaMachineProofApprovalDate = (raMachineProofApprovalDate.getMonth() + 1) + '/' + raMachineProofApprovalDate.getDate() + '/' + raMachineProofApprovalDate.getFullYear();

            var rampadate = new Date(raMachineProofApprovalDate.getFullYear(), raMachineProofApprovalDate.getMonth(), raMachineProofApprovalDate.getDate());
            if (rampadate > todayDate) {
                toastr.warning(" RA machine proof approval date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.ProdMachineProofApprovalDate == undefined || $scope.ProdMachineProofApprovalDate == "") {
            var cProdMachineProofApprovalDate = '';
        } else {
            var prodMachineProofApprovalDate = new Date($scope.ProdMachineProofApprovalDate.split("/").reverse().join("-"));
            var cProdMachineProofApprovalDate = (prodMachineProofApprovalDate.getMonth() + 1) + '/' + prodMachineProofApprovalDate.getDate() + '/' + prodMachineProofApprovalDate.getFullYear();

            var pmpadate = new Date(prodMachineProofApprovalDate.getFullYear(), prodMachineProofApprovalDate.getMonth(), prodMachineProofApprovalDate.getDate());
            if (pmpadate > todayDate) {
                toastr.warning(" Production machine proof approval date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.PmsStartDate == undefined || $scope.PmsStartDate == "") {
            var cPmsStartDate = '';
        } else {
            var pmsStartDate = new Date($scope.PmsStartDate.split("/").reverse().join("-"));
            var cPmsStartDate = (pmsStartDate.getMonth() + 1) + '/' + pmsStartDate.getDate() + '/' + pmsStartDate.getFullYear();

            var pmssdate = new Date(pmsStartDate.getFullYear(), pmsStartDate.getMonth(), pmsStartDate.getDate());
            if (pmssdate > todayDate) {
                toastr.warning(" PMS start date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.PmsEndDate == undefined || $scope.PmsEndDate == "") {
            var cPmsEndDate = '';
        } else {
            var pmsEndDate = new Date($scope.PmsEndDate.split("/").reverse().join("-"));
            var cPmsEndDate = (pmsEndDate.getMonth() + 1) + '/' + pmsEndDate.getDate() + '/' + pmsEndDate.getFullYear();

            var pmsedate = new Date(pmsEndDate.getFullYear(), pmsEndDate.getMonth(), pmsEndDate.getDate());
            if (pmsedate > todayDate) {
                toastr.warning(" PMS end date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.FoilStabilityStartDate == undefined || $scope.FoilStabilityStartDate == "") {
            var cFoilStabilityStartDate = '';
        } else {
            var foilStabilityStartDate = new Date($scope.FoilStabilityStartDate.split("/").reverse().join("-"));
            var cFoilStabilityStartDate = (foilStabilityStartDate.getMonth() + 1) + '/' + foilStabilityStartDate.getDate() + '/' + foilStabilityStartDate.getFullYear();

            var foilsdate = new Date(foilStabilityStartDate.getFullYear(), foilStabilityStartDate.getMonth(), foilStabilityStartDate.getDate());
            if (foilsdate > todayDate) {
                toastr.warning(" Foil stability start date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.FoilStabilityEndDate == undefined || $scope.FoilStabilityEndDate == "") {
            var cFoilStabilityEndDate = '';
        } else {
            var foilStabilityEndDate = new Date($scope.FoilStabilityEndDate.split("/").reverse().join("-"));
            var cFoilStabilityEndDate = (foilStabilityEndDate.getMonth() + 1) + '/' + foilStabilityEndDate.getDate() + '/' + foilStabilityEndDate.getFullYear();

            var foiledate = new Date(foilStabilityEndDate.getFullYear(), foilStabilityEndDate.getMonth(), foilStabilityEndDate.getDate());
            if (foiledate > todayDate) {
                toastr.warning(" Foil stability end date cannot be greater than current date !");
                return false;
            }
        }

        if ($scope.FoilInfoShareDate == undefined || $scope.FoilInfoShareDate == "") {
            var cFoilInfoShareDate = '';
        } else {
            var foilInfoShareDate = new Date($scope.FoilInfoShareDate.split("/").reverse().join("-"));
            var cFoilInfoShareDate = (foilInfoShareDate.getMonth() + 1) + '/' + foilInfoShareDate.getDate() + '/' + foilInfoShareDate.getFullYear();

            var foilshdate = new Date(foilInfoShareDate.getFullYear(), foilInfoShareDate.getMonth(), foilInfoShareDate.getDate());
            if (foilshdate > todayDate) {
                toastr.warning(" Foil stability share date cannot be greater than current date !");
                return false;
            }
        }

        var cStartDate = null;
        var cEndDate = null;

        var startDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        var strdate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        cStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();
        if (strdate>prdate ) {
            toastr.warning("Secondary Packaging Development Packaging receive date cannot be greater than Packaging receive date !");
            return false;
        }
        if ($scope.EndDate == '' || typeof $scope.EndDate == 'undefined') {
            ConvertedEndDate = null;
            endDate = null;
        }
        else {
            var endDate = new Date($scope.EndDate.split("/").reverse().join("-"));
            cEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
            edate = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());

            if (startDate > endDate) {
                toastr.warning("Start Date  Cannot be Greater Than End Date !");
                return false;
            }
            if (edate > todayDate) {
                toastr.warning("End Date  Cannot be Greater Than current Date !");
                return false;
            }
        }

        var sdate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        if (sdate > todayDate) {
            toastr.warning("Start Date  Cannot be Greater Than Current Date !");
            return false;
        }

        $scope.SaveDb = {};
        $scope.SaveDb.SecondaryPackagingID = $scope.uiID;
        $scope.SaveDb.DepartmentCode = $scope.DepartmentCode;
        $scope.SaveDb.Department = $scope.frmSecondaryPackagingDevelopment.Department;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.PackagingReceiveDate = cPackagingReceiveDate;
        $scope.SaveDb.ArtWorkReceiveDate = cArtWorkReceiveDate;
        $scope.SaveDb.FdArtWorkApprovalDate = cAFdArtWorkApprovalDate;
        $scope.SaveDb.FdArtWorkComments = $scope.FdArtWorkComments;
        $scope.SaveDb.RaArtWorkApprovalDate = cRaArtWorkApprovalDate;
        $scope.SaveDb.RaArtWorkComments = $scope.RaArtWorkComments;
        $scope.SaveDb.ProdArtWorkApprovalDate = cProdArtWorkApprovalDate;
        $scope.SaveDb.ProdArtWorkComments = $scope.ProdArtWorkComments;
        $scope.SaveDb.FdMachineProofApprovalDate = cFdMachineProofApprovalDate;
        $scope.SaveDb.FdMachineProofComments = $scope.FdMachineProofComments;
        $scope.SaveDb.RaMachineProofApprovalDate = cRaMachineProofApprovalDate;
        $scope.SaveDb.RaMachineProofComments = $scope.RaMachineProofComments;
        $scope.SaveDb.ProdMachineProofApprovalDate = cProdMachineProofApprovalDate;
        $scope.SaveDb.ProdMachineProofComments = $scope.ProdMachineProofComments;
        $scope.SaveDb.PmsStartDate = cPmsStartDate;
        $scope.SaveDb.PmsEndDate = cPmsEndDate;
        $scope.SaveDb.PmsComments = $scope.PmsComments;
        $scope.SaveDb.FoilStabilityStartDate = cFoilStabilityStartDate;
        $scope.SaveDb.FoilStabilityEndDate = cFoilStabilityEndDate;
        $scope.SaveDb.FoilInfoShareDate = cFoilInfoShareDate;
        $scope.SaveDb.FoilInfoComments = $scope.FoilInfoComments;
        $scope.SaveDb.StartDate = cStartDate;
        $scope.SaveDb.EndDate = cEndDate;
        $scope.SaveDb.Remarks = $scope.Remarks;

        if ($scope.uiID == '' || typeof $scope.uiID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "SecondaryPackagingDevelopment/InsertData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "SecondaryPackagingDevelopment/UpdateData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    //Search Data
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SecondaryPackagingDevelopment/SearchData"
        }).then(function (response) {
            if (response.data != "") {
                $('#SearchModal').modal('toggle');
                $scope.SearchGrid.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    var SearchColumnList = [
        { name: 'SecondaryPackagingID', displayName: "ID", visible: false },
        { name: 'DepartmentCode', displayName: "DepartmentCode", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 150 },
        { name: 'PackagingReceiveDate', displayName: "Packaging Receive Date", cellFilter: "FullDateTime", width: 250 },
        { name: 'ArtWorkReceiveDate', displayName: "ArtWork Receive Date", cellFilter: "FullDateTime", width: 250 },
        { name: 'FdArtWorkApprovalDate', displayName: "FD ArtWork Approval Date", cellFilter: "FullDateTime", width: 250 },
        { name: 'FdArtWorkComments', displayName: "FD ArtWork Comments", width: 300 },
        { name: 'RaArtWorkApprovalDate', displayName: "RA ArtWork Approval Date", cellFilter: "FullDateTime", width: 250 },
        { name: 'RaArtWorkComments', displayName: "RA ArtWork Comments", width: 300 },
        { name: 'ProdArtWorkApprovalDate', displayName: "Prod ArtWork Approval Date", cellFilter: "FullDateTime", width: 250 },
        { name: 'ProdArtWorkComments', displayName: "Prod ArtWork Comments", width: 300 },
        { name: 'FdMachineProofApprovalDate', displayName: "FD Machine Proof Approval Date", cellFilter: "FullDateTime", width: 250 },
        { name: 'FdMachineProofComments', displayName: "FD Machine Proof Comments", width: 300 },
        { name: 'RaMachineProofApprovalDate', displayName: "RA Machine Proof Approval Date", cellFilter: "FullDateTime", width: 250 },
        { name: 'RaMachineProofComments', displayName: "RA Machine Proof Comments", width: 300 },
        { name: 'ProdMachineProofApprovalDate', displayName: "Prod Machine Proof Approval Date", cellFilter: "FullDateTime", width: 300 },
        { name: 'ProdMachineProofComments', displayName: "Prod Machine Proof Comments", width: 300 },
        { name: 'PmsStartDate', displayName: "PMS Start Date", cellFilter: "FullDateTime", width: 200 },
        { name: 'PmsEndDate', displayName: "PMS End Date", cellFilter: "FullDateTime", width: 200 },
        { name: 'PmsComments', displayName: "PMS Comments", width: 300 },
        { name: 'FoilStabilityStartDate', displayName: "Foil Stability Start Date", cellFilter: "FullDateTime", width: 200 },
        { name: 'FoilStabilityEndDate', displayName: "Foil Stability End Date", cellFilter: "FullDateTime", width: 200 },
        { name: 'FoilInfoShareDate', displayName: "Foil Info Share Date", cellFilter: "FullDateTime", width: 200 },
        { name: 'FoilInfoComments', displayName: "Foil Info Comments", width: 300 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'Remarks', displayName: "Remarks", width: 300 },
        { name: 'CheckStatus', displayName: "Checking Status", width: 150 },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: 150 }

    ];
    $scope.SearchGrid = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: SearchColumnList,
        rowTemplate: SearchRowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.SearchGrid = gridApi;
        }
    };
    function SearchRowTemplate() {
        return '<div ng-dblclick="grid.appScope.SearchRowDblClick(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.SearchRowDblClick = function (row) {
        $scope.uiID = row.entity.SecondaryPackagingID;
        $scope.DepartmentCode = row.entity.DepartmentCode;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.PackagingReceiveDate = $filter('FullDateTime')(row.entity.PackagingReceiveDate);
        $scope.ArtWorkReceiveDate = $filter('FullDateTime')(row.entity.ArtWorkReceiveDate);
        $scope.FdArtWorkApprovalDate = $filter('FullDateTime')(row.entity.FdArtWorkApprovalDate);
        $scope.FdArtWorkComments = row.entity.FdArtWorkComments;
        $scope.RaArtWorkApprovalDate = $filter('FullDateTime')(row.entity.RaArtWorkApprovalDate);
        $scope.RaArtWorkComments = row.entity.RaArtWorkComments;
        $scope.ProdArtWorkApprovalDate = $filter('FullDateTime')(row.entity.ProdArtWorkApprovalDate);
        $scope.ProdArtWorkComments = row.entity.ProdArtWorkComments;
        $scope.FdMachineProofApprovalDate = $filter('FullDateTime')(row.entity.FdMachineProofApprovalDate);
        $scope.FdMachineProofComments = row.entity.FdMachineProofComments;
        $scope.RaMachineProofApprovalDate = $filter('FullDateTime')(row.entity.RaMachineProofApprovalDate);
        $scope.RaMachineProofComments = row.entity.RaMachineProofComments;
        $scope.ProdMachineProofApprovalDate = $filter('FullDateTime')(row.entity.ProdMachineProofApprovalDate);
        $scope.ProdMachineProofComments = row.entity.ProdMachineProofComments;
        $scope.PmsStartDate = $filter('FullDateTime')(row.entity.PmsStartDate);
        $scope.PmsEndDate = $filter('FullDateTime')(row.entity.PmsEndDate);
        $scope.PmsComments = row.entity.PmsComments;
        $scope.FoilStabilityStartDate = $filter('FullDateTime')(row.entity.FoilStabilityStartDate);
        $scope.FoilStabilityEndDate = $filter('FullDateTime')(row.entity.FoilStabilityEndDate);
        $scope.FoilInfoShareDate = $filter('FullDateTime')(row.entity.FoilInfoShareDate);
        $scope.FoilInfoComments = row.entity.FoilInfoComments;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.uiID);
        $('#SearchModal').modal('hide');

        if (row.entity.CheckStatus === "" || row.entity.CheckStatus === undefined || row.entity.CheckStatus === null || row.entity.CheckStatus === "NotApproved" || row.entity.CheckStatus === "OnHold") {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
    };

    //Reset Data
    $scope.ResetData = function () {
        $scope.SecondaryPackagingID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.PackagingReceiveDate = "";
        $scope.ArtWorkReceiveDate = "";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.FdArtWorkApprovalDate = "";
        $scope.FdArtWorkComments = "";
        $scope.RaArtWorkApprovalDate = "";
        $scope.RaArtWorkComments = "";
        $scope.ProdArtWorkApprovalDate = "";
        $scope.ProdArtWorkComments = "";
        $scope.FdMachineProofApprovalDate = "";
        $scope.FdMachineProofComments = "";
        $scope.RaMachineProofApprovalDate = "";
        $scope.RaMachineProofComments = "";
        $scope.ProdMachineProofApprovalDate = "";
        $scope.ProdMachineProofComments = "";
        $scope.PmsStartDate = "";
        $scope.PmsEndDate = "";
        $scope.PmsComments = "";
        $scope.FoilStabilityStartDate = "";
        $scope.FoilStabilityEndDate = "";
        $scope.FoilInfoShareDate = "";
        $scope.FoilInfoComments = "";
        $scope.Remarks = "";

        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    //Document Loading
    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Proposal No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'Size', displayName: "Size", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: 200 },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        {
            name: 'DeleteAction', enableFiltering: false, displayName: "Action",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200"
        }
    ];
    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
    };
    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var win = window.open(src, '_blank');
        win.focus();
    }
    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
            '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
    }
    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Remove?");
        if (r) {
            var FolderName = 'SecondaryPackagingDevelopment';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message != " ") {
                    toastr.success("Successfully Deleted!");
                    var index = $scope.gridDocOptions.data.indexOf(row.entity);
                    $scope.gridDocOptions.data.splice(index, 1);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    }
    $scope.UploadDocument = function (FolderName, ProposalNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var proposalNo = $("#" + ProposalNoTxtFldId).val();
        var DocName = $("#DocName").val();
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
        var name = files[0].name;

        var regex = new RegExp("(.*?)\.(pdf)$");
        if (!(regex.test(name))) {
            $('#DocFile').val('');
            alert('Please select correct file format');
            return false;
        }

        if (files[0].size > 2097152) // 2 mb for bytes.
        {
            $('#DocFile').val('');
            alert("File size must under 2mb!");
            return false;
        }

        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + proposalNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            $scope.GetDocinfo($scope.uiID);
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] == "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };
    $scope.GetDocinfo = function (TrackNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: {
                PrNo: $scope.ProjectNo, FormName: "frmSecondaryPackagingDevelopment", TrackNo: TrackNo
            }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }
});