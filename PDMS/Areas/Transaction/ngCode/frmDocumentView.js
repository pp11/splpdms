app.controller("DocumentViewCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(157);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DocumentView/GetApprovedProposalList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
                // $scope.Reset();
                $scope.gridAllProjectOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnProjectList = [
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250 }

    ];

    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        // enableHorizontalScrollbar: true,
        //  enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridAllProjectOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************
    $scope.GetFormList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DocumentView/GetFormList"
        }).then(function (response) {
            if (response.data != "") {
                $scope.FormNames = response.data;
            } 
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }
    $scope.GetFormList();

    $scope.Reset = function () {
        //$scope.SpecStpID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.gridDocOptions.data = [];
        $scope.frmDocumentView.FRMName = undefined;
    };

   
    //**************************Docinfo************************************//

    var columnDocList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Pr No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "350" },
        { name: 'UploadedBy', displayName: "Uploaded By", width: "250" },
        { name: 'UploadedDate', displayName: "Uploaded Date", cellFilter: "FullDateTime", width: "150" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "150" },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "150" },
        //{ name: 'DeleteAction', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200" }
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
        var win = window.open();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }

    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        //var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
                '<a role="button" id="download_PDF" href="' + src + '" download="' + row.entity.FileName + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
        //win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }
    
    $scope.GetDocinfo = function () {
        $scope.gridDocOptions.data = [];
        var url = $scope.frmDocumentView.FRMName.Url.split('/');
        var formName = url[url.length - 1];
        if ($scope.frmDocumentView.FRMName.MenuHead == 'PMD' || $scope.frmDocumentView.FRMName.MenuHead == 'IMD') {
            formName = url[url.length-2];
        }
        $http({
            method: "POST",
            url: MyApp.rootPath + "DocumentView/GetDocInfo",
            params: { PrNo: $scope.ProjectNo, FormName: formName}
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
            else
            {
                toastr.warning('No Data found!');
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //************************end of Docinfo*******************************************//
});