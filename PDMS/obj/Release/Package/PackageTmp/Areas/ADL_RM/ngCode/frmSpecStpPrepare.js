app.controller("SpecStpPrepareCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(18);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SpecStpPrepare/GetProjectList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
                $scope.Reset();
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
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 180 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 500 },
        { name: 'DosageName', displayName: "Dosage Form", width: 200 },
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
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    $scope.GetItemList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "SpecStpPrepare/GetItemList",
            datatype: JSON,
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data != "") {
                $('#ItemListModal').modal('show');
                //$scope.Reset();
                $scope.gridItemListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnItemList = [
        { name: 'ItemName', displayName: "Item Name", width: 250 },
        { name: 'ItemTypeCode', displayName: "Type code", width: 80, visible: false },
        { name: 'ItemTypeName', displayName: "Item Type", width: 80 },
        { name: 'QAControlNo', displayName: "QA Control No", width: 100 },
        { name: 'ManufacturerName', displayName: "Manufacturer", width: 200 },
        { name: 'SupplierName', displayName: "Supplier", width: 200 },
        { name: 'LocalAgentName', displayName: "Local Agent", width: 200 }

    ];

    $scope.gridItemListOptions = {
        enableFiltering: true,
        //  enableHorizontalScrollbar: true,
        //  enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnItemList,
        rowTemplate: rowItemTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridItemListOptions = gridApi;
        }
    };

    function rowItemTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickItem(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickItem = function (row) {
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.QAControlNo = row.entity.QAControlNo;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $('#ItemListModal').modal('hide');
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var startDate = new Date($scope.StartTimeModal.split("/").reverse().join("-"));
        var ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        var endDate = new Date($scope.EndTimeModal.split("/").reverse().join("-"));
        var ConvertedEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();

        var shareDate = new Date($scope.ShareWithOthersDate.split("/").reverse().join("-"));
        var ConvertedShareDate = (shareDate.getMonth() + 1) + '/' + shareDate.getDate() + '/' + shareDate.getFullYear();

        $scope.SpecStpPrepareDB = {};
        $scope.SpecStpPrepareDB.ProjectNo = $scope.ProjectNo;
        $scope.SpecStpPrepareDB.Status = $scope.Status;
        $scope.SpecStpPrepareDB.StartDate = ConvertedStartDate;
        $scope.SpecStpPrepareDB.EndDate = ConvertedEndDate;
        $scope.SpecStpPrepareDB.ShareWithOthersDate = ConvertedShareDate;
        $scope.SpecStpPrepareDB.ItemTypeCode = $scope.ItemTypeCode;
        $scope.SpecStpPrepareDB.ItemName = $scope.ItemName;
        $scope.SpecStpPrepareDB.QAControlNo = $scope.QAControlNo;
        $scope.SpecStpPrepareDB.MethodType = $scope.MethodType;
        $scope.SpecStpPrepareDB.Remarks = $scope.Remarks;
        $scope.SpecStpPrepareDB.AdlRmSpecStpPrepareID = $scope.AdlRmSpecStpPrepareID;

        if ($scope.AdlRmSpecStpPrepareID == '' || typeof $scope.AdlRmSpecStpPrepareID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "SpecStpPrepare/InsertSpecStpPrepare",
                datatype: "json",
                data: { master: $scope.SpecStpPrepareDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.AdlRmSpecStpPrepareID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "SpecStpPrepare/UpdateSpecStpPrepare",
                datatype: "json",
                data: { master: $scope.SpecStpPrepareDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.AdlRmSpecStpPrepareID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    //***********end Save data***********//

    $scope.Reset = function () {
        $scope.AdlRmSpecStpPrepareID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.ItemName = "";
        $scope.ItemTypeCode = "";
        $scope.ItemTypeName = "";
        $scope.QAControlNo = "";
        $scope.ShareWithOthersDate = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.AnalysisBy = "";
        $scope.Remarks = "";
        $scope.ManufacturerName = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.MethodType = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.btndis = true;
    };

    $scope.GetCount = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "SpecStpPrepare/GetDuplicateMethod",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo, MethodType: $scope.MethodType, QAControlNo: $scope.QAControlNo }
        }).then(function (response) {
            if (response.data.Code > 0) {
                toastr.error("Method is already entered for this Item!");
                //  $scope.btnSave.visible = false;
                $scope.btndis = false;
            } else {
                $scope.btndis = true;
            }
        });
    };

    //******** search  Item  Analysis ***************//

    $scope.GetSpecStpPrepareList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SpecStpPrepare/GetSpecStpPrepareList"
        }).then(function (response) {
            if (response.data != "") {
                $('#SpecStpPrepareModal').modal('show');
                $scope.gridSpecStpPrepareOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnAnalysisList = [
        { name: 'AdlRmSpecStpPrepareID', displayName: "Spec & Stp Prepare ID", width: 100, visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 200 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'ItemName', displayName: "ItemName", width: 200 },
        { name: 'ItemTypeCode', displayName: "Item Type Code", width: 100, visible: false },
        { name: 'ItemTypeName', displayName: "Type", width: 80 },
        { name: 'MethodType', displayName: "Method Type", width: 80 },
        { name: 'QAControlNo', displayName: "QAControlNo", width: 80 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'ShareWithOthersDate', displayName: "Share Date", cellFilter: "FullDateTime", width: 120, visible: false },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false },
        { name: 'ManufacturerName', displayName: "ManufacturerName", width: 120, visible: false },
        { name: 'LocalAgentName', displayName: "LocalAgentName", width: 120, visible: false },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }

    ];

    $scope.gridSpecStpPrepareOptions = {
        enableFiltering: true,
        //    enableHorizontalScrollbar: true,
        //   enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnAnalysisList,
        rowTemplate: rowAnalysisTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridSpecStpPrepareOptions = gridApi;
        }
    };

    function rowAnalysisTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickAnalysis(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickAnalysis = function (row) {
        $scope.AdlRmSpecStpPrepareID = row.entity.AdlRmSpecStpPrepareID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.DosageForm = row.entity.DosageName;
        $scope.StartTimeModal = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndTimeModal = $filter('FullDateTime')(row.entity.EndDate);
        $scope.ShareWithOthersDate = $filter('FullDateTime')(row.entity.ShareWithOthersDate);
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.QAControlNo = row.entity.QAControlNo;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.Remarks = row.entity.Remarks;
        $scope.MethodType = row.entity.MethodType;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.AdlRmSpecStpPrepareID);
        $('#SpecStpPrepareModal').modal('hide');
    };

    //*********** end  of search *********************//

    //**************************Docinfo************************************//

    var columnDocList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Pr No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "200" },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        { name: 'DeleteAction', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200" }
    ];

    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
        //rowTemplate: rowDocument()
    };

    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var win = window.open();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }

    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
            '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }

    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Delete?");
        if (r) {
            var FolderName = 'SpecStpPrepare';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var PrNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: PrNo }
            }).then(function (response) {
                if (response.data.Message !== " ") {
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

    $scope.UploadDocument = function (FolderName, MstrID) {
        var trackNo = '';
        if ($scope.AdlRmSpecStpPrepareID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.AdlRmSpecStpPrepareID;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.AdlRmSpecStpPrepareID;
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
        if (files.length <= 0) {
            toastr.warning("Please Select a File !");
            return false;
        }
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
        //var myID = 3; //uncomment this to make sure the ajax URL works
        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath +
                        'Home/UploadManager?FolderName=' +
                        FolderName +
                        '&PrNo=' +
                        prNo +
                        '&DocName=' +
                        DocName +
                        '&TrackNo=' +
                        trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            $scope.GetDocinfo();
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] === "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };

    $scope.GetDocinfo = function () {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.AdlRmSpecStpPrepareID, FormName: "frmSpecStpPrepare", TrackNo: $scope.AdlRmSpecStpPrepareID }
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //************************end of Docinfo*******************************************//
});