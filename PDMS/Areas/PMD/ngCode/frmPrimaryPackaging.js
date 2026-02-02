app.controller("PrimaryPackagingCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(129);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PrimaryPackaging/GetProjectList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
                //  $scope.Reset();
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
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 400 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 200 }

    ];

    $scope.gridAllProjectOptions = {
        enableFiltering: true,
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

    $scope.Reset = function () {
        $scope.PrimaryPackagingMstID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.ArtworkStartDate = "";
        $scope.ArtworkEndDate = "";
        $scope.InformToOtherDate = "";
        $scope.ApprovalDate = "";
        $scope.ArtworkRemarks = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridPrinterDetailsOptions.data = [];
        $scope.Type = "";
        $scope.PrinterName = "";
        $scope.ETADate = "";
        $scope.DeliveryDate = "";
        $scope.OutputToPrinter = "";
        $scope.MachineProofStatus = "";
        $scope.DocName = "";
        //$scope.DocFile = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    ///*********dtl grid *************

    var PrinterDetailsColumnList = [
        { name: 'PrimaryPackagingDtlID', visible: false },
        { name: 'PrimaryPackagingMstID', visible: false },
        { name: 'Type', displayName: "Type", width: "150" },
        { name: 'PrinterName', displayName: "Printer Name", width: "250" },
        { name: 'OutputToPrinter', displayName: "Output To Printer", width: "150" },
        { name: 'MachineProofStatus', displayName: "Machine Proof Status", width: "150" },
        { name: 'ETADate', displayName: "ETA Date", width: "100", enableFiltering: false },
        { name: 'DeliveryDate', displayName: "Delivery Date", width: "100", enableFiltering: false },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "80", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "80",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.gridPrinterDetailsOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: PrinterDetailsColumnList
    };

    $scope.editItemGrid = function (row) {
        $('#PrinterDetailsModal').modal('show');
        $scope.Type = row.entity.Type;
        $scope.PrinterName = row.entity.PrinterName;
        $scope.OutputToPrinter = row.entity.OutputToPrinter;
        $scope.MachineProofStatus = row.entity.MachineProofStatus;
        $scope.ETADate = row.entity.ETADate;
        $scope.DeliveryDate = row.entity.DeliveryDate;
        index = $scope.gridPrinterDetailsOptions.data.indexOf(row.entity);
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridPrinterDetailsOptions.data.indexOf(row.entity);
        $scope.gridPrinterDetailsOptions.data.splice(index, 1);
    };

    $scope.ShowDataPopUp = function () {
        $scope.Type = "";
        $scope.PrinterName = "";
        $scope.OutputToPrinter = "";
        $scope.MachineProofStatus = "";
        $scope.ETADate = "";
        $scope.DeliveryDate = "";
        index = null;
        $('#PrinterDetailsModal').modal('show');
    }

    $scope.addRowToItemGrid = function () {
        if (index != null) {
            $scope.gridPrinterDetailsOptions.data.splice(index, 1);
        }

        $scope.gridPrinterDetailsOptions.data.push({
            PrimaryPackagingDtlID: "",
            PrimaryPackagingMstID: "",
            PrinterName: $scope.PrinterName,
            Type: $scope.Type,
            OutputToPrinter: $scope.OutputToPrinter,
            MachineProofStatus: $scope.MachineProofStatus,
            ETADate: $scope.ETADate,
            DeliveryDate: $scope.DeliveryDate
        });

        $scope.PrinterName = "";
        $scope.Type = "";
        $scope.OutputToPrinter = "";
        $scope.MachineProofStatus = "";
        $scope.ETADate = "";
        $scope.DeliveryDate = "";
        index = null;
        $('#PrinterDetailsModal').modal('hide');
    };

    //************FIND Batch No ******************/

    $scope.SaveData = function () {
        var artworkStartDate = new Date($scope.ArtworkStartDate.split("/").reverse().join("-"));
        var ConvertedArtworkStartDate = (artworkStartDate.getMonth() + 1) + '/' + artworkStartDate.getDate() + '/' + artworkStartDate.getFullYear();

        var artworkEndDate = new Date($scope.ArtworkEndDate.split("/").reverse().join("-"));
        var ConvertedArtworkEndDate = (artworkEndDate.getMonth() + 1) + '/' + artworkEndDate.getDate() + '/' + artworkEndDate.getFullYear();

        var InformToOtherDate = new Date($scope.InformToOtherDate.split("/").reverse().join("-"));
        var ConvertedInformToOtherDate = (InformToOtherDate.getMonth() + 1) + '/' + InformToOtherDate.getDate() + '/' + InformToOtherDate.getFullYear();

        var ApprovalDate = new Date($scope.ApprovalDate.split("/").reverse().join("-"));
        var ConvertedApprovalDate = (ApprovalDate.getMonth() + 1) + '/' + ApprovalDate.getDate() + '/' + ApprovalDate.getFullYear();

        $scope.PrimaryPackagingMst = {};
        $scope.PrimaryPackagingMst.PrimaryPackagingMstID = $scope.PrimaryPackagingMstID;
        $scope.PrimaryPackagingMst.Department = $scope.frmPrimaryPackaging.Department;
        $scope.PrimaryPackagingMst.ProjectNo = $scope.ProjectNo;
        $scope.PrimaryPackagingMst.ArtworkStartDate = ConvertedArtworkStartDate;
        $scope.PrimaryPackagingMst.ArtworkEndDate = ConvertedArtworkEndDate;
        $scope.PrimaryPackagingMst.ArtworkRemarks = $scope.ArtworkRemarks;
        $scope.PrimaryPackagingMst.InformToOtherDate = ConvertedInformToOtherDate;
        $scope.PrimaryPackagingMst.ApprovalDate = ConvertedApprovalDate;
        $scope.PrimaryPackagingMst.Remarks = $scope.Remarks;

        var PrimaryPackagingDtl = $scope.gridPrinterDetailsOptions.data;

        if (PrimaryPackagingDtl != '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "PrimaryPackaging/SavePrimaryPackaging",
                datatype: "json",
                data: { mst: $scope.PrimaryPackagingMst, dtls: PrimaryPackagingDtl }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.PrimaryPackagingMstID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    $scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            toastr.error("Please enter details data!");
        }
    };

    $scope.GetPrimaryPackagingMstList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PrimaryPackaging/GetPrimaryPackagingMstList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#PrimaryPackagingModal').modal('show');
                $scope.gridPrimaryPackagingOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnFDList = [

        { name: 'PrimaryPackagingMstID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "350" },
        { name: 'DosageForm', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticClass', displayName: "Therapeutic Class", width: "200" },
        { name: 'ArtworkStartDate', displayName: "Artwork Start Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'ArtworkEndDate', displayName: "Artwork End Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'Remarks', displayName: "Remarks", visible: false },

    ];

    $scope.gridPrimaryPackagingOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnFDList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickCompSearch = function (row) {
        $scope.PrimaryPackagingMstID = row.entity.PrimaryPackagingMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageForm;
        $scope.TherapeuticClass = row.entity.TherapeuticClass;
        $scope.ArtworkRemarks = row.entity.ArtworkRemarks;
        $scope.ArtworkStartDate = $filter('FullDateTime')(row.entity.ArtworkStartDate);
        $scope.ArtworkEndDate = $filter('FullDateTime')(row.entity.ArtworkEndDate);
        $scope.InformToOtherDate = $filter('FullDateTime')(row.entity.InformToOtherDate);
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        $scope.Remarks = row.entity.Remarks;
        $scope.GetPrimaryPackagingDtlList();
        $scope.GetDocinfo($scope.PrimaryPackagingMstID);
        $scope.btnSaveValue = "Update";
        $('#PrimaryPackagingModal').modal('hide');
    };

    $scope.GetPrimaryPackagingDtlList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "PrimaryPackaging/GetPrimaryPackagingDtlList",
            data: { mstId: $scope.PrimaryPackagingMstID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridPrinterDetailsOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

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
            var FolderName = 'PrimaryPackaging';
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

    $scope.UploadDocument = function (FolderName, ProjectNo) {
        var trackNo = '';
        if ($scope.PrimaryPackagingMstID == "" || $scope.PrimaryPackagingMstID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.PrimaryPackagingMstID;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        var prNo = $scope.ProjectNo;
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
                            $scope.GetDocinfo($scope.PrimaryPackagingID);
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmPrimaryPackaging", TrackNo: $scope.PrimaryPackagingMstID }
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