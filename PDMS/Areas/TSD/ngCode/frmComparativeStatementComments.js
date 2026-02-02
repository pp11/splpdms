app.controller("ComparativeStatementCommentsCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(73);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.isDisable = false;
    $scope.isTSD = true;
    $scope.isADL = false;
    $scope.isTSDRequired = "";
    $scope.isADLRequired = "required";

    var index = "";

    $scope.GetProjectInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ComparativeStatementComments/GetProjectListForComparativeStatement"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProjectModal').modal('show');
                $scope.gridAllProjectOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.GetComparativeStatementList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ComparativeStatementComments/GetComparativeStatementList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ComparativeStatementModal').modal('show');
                $scope.gridComparativeStatementOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    var columnComparativeStatementList = [

        { name: 'CSMstID', displayName: "CSMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "130" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "120" },
        { name: 'ItemTypeName', displayName: "Item Type Name ", width: "160" },
        { name: 'ItemName', displayName: "Item Name  ", width: "200" },
        { name: 'FinalizeNo', displayName: "Finalize No", width: "225" },
        { name: 'FinalizeDate', displayName: "Finalize Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'ItemTypeCode', displayName: "Item Type Code  ", visible: false },
        //{ name: 'ItemTypeName', displayName: "Item Type Name ", visible: false },
        //{ name: 'ItemName', displayName: "Item Name  ", visible: false },
        { name: 'Specification', displayName: "Specification ", visible: false },
        { name: 'UnitMeasure', displayName: "UnitMeasure ", visible: false },
        { name: 'MOQ', displayName: "MOQ  ", visible: false },
        { name: 'Qty', displayName: "Qty  ", visible: false },
        { name: 'Remarks', displayName: "Remarks ", visible: false },
        //{ name: 'TsdStatus', displayName: "TsdStatus ", visible: false },
        { name: 'DptShortName', displayName: "DptShortName ", visible: false }

    ];

    $scope.gridComparativeStatementOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnComparativeStatementList,
        rowTemplate: rowComparativeStatementTemplate()
    };

    function rowComparativeStatementTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowComparativeStatementDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowComparativeStatementDblClickComp = function (row) {
        $scope.Reset();

        $scope.uiID = row.entity.CSMstID;
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        //$scope.uiCode = row.entity.FinalizeNo;
        $scope.ItemName = row.entity.ItemName;
        $scope.frmComparativeStatement.ItemType = row.entity;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.MOQ = row.entity.MOQ;
        $scope.Qty = row.entity.Qty;
        $scope.Remarks = row.entity.Remarks;
        $scope.Specification = row.entity.Specification;
        $scope.dptShortName = row.entity.DptShortName;
        $scope.Remarks = row.entity.Remarks;

        $http({
            method: "POST",
            url: MyApp.rootPath + "ComparativeStatementComments/GetCSDtlInfoByCSMstId",
            datatype: "json",
            data: { CSMstId: $scope.uiID }
        }).then(function (response) {
            $scope.gridComparativeStatementDtlOptions.data = response.data;
            $scope.GetDocinfo($scope.uiID);
            var gridComparativeStatementDtlOptions = $scope.gridComparativeStatementDtlOptions.data
            if (gridComparativeStatementDtlOptions.length > 0) {
                for (var i = gridComparativeStatementDtlOptions.length - 1; i >= 0; i--) {
                    if ((gridComparativeStatementDtlOptions[i].TsdStatus === "" || gridComparativeStatementDtlOptions[i].TsdStatus === null)) {
                        $scope.isDisable = false;
                        $scope.btnSaveValue = "Update";
                    } else {
                        $scope.isDisable = true;
                        $scope.btnSaveValue = "Save";
                        break;
                    }
                }
            }
            //if (row.entity.TsdStatus === "" || row.entity.TsdStatus === undefined || row.entity.TsdStatus === null) {
            //    $scope.isDisable = false;
            //    $scope.btnSaveValue = "Update";
            //} else {
            //    $scope.isDisable = true;
            //    $scope.btnSaveValue = "Save";
            //}
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#ComparativeStatementModal').modal('hide');
    };

    var columnAllProjectList = [

        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" }

    ];
    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProjectList,
        rowTemplate: rowAllProjectTemplate()
    };
    function rowAllProjectTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowAllProjectDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowAllProjectDblClickComp = function (row) {
        $scope.Reset();

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.RequisitionNoPlaceholder = "Please Double Click Here";
        $scope.RequisitionNoClass = "form-white clickable";

        $('#AllProjectModal').modal('hide');
    };

    $scope.GetRequisitionInfo = function () {
        if ($scope.ProjectNo == undefined || $scope.ProjectNo == "") {
            return false;
        }
        else {
            $http({
                method: "POST",
                url: MyApp.rootPath + "ComparativeStatementComments/GetRequisitionInfoByProjectNo",
                datatype: "json",
                data: { ProjectNo: $scope.ProjectNo }
            }).then(function (response) {
                //$('#RequisitionInfoModal').modal('show');
                $scope.gridRequisitionInfoOptions.data = response.data;
                if (response.data.length > 0) {
                    $('#RequisitionInfoModal').modal('show');
                }
            }, function () {
                toastr.warning("Error Occurred!");
            });
        }
    }
    var columnRequisitionInfoList = [

        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "300" },
        { name: 'DepartmentName', displayName: "Department Name", width: "400" },
        { name: 'FinalizeNo', displayName: "Finalize No", width: "400" },
        { name: 'FinalizeDate', displayName: "Finalize Date ", cellFilter: "FullDateTime", width: "400" }

    ];
    $scope.gridRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnRequisitionInfoList,
        rowTemplate: rowRequisitionInfoTemplate()
    };
    function rowRequisitionInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowRequisitionInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowRequisitionInfoDblClickComp = function (row) {
        // $scope.Reset();
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.btnSaveValue = "Save";
        $http({
            method: "POST",
            url: MyApp.rootPath + "ComparativeStatementComments/GetItemDtlInfoByRequisitionNo",
            datatype: "json",
            data: { RequisitionNo: $scope.RequisitionNo }
        }).then(function (response) {
            $scope.frmComparativeStatement.ItemType = undefined;
            $scope.ItemTypeInfoes = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
            });
        $scope.uiID = "";
        $scope.ItemName = "";
        $scope.UnitMeasure = "";
        $scope.MOQ = "";
        $scope.Qty = "";
        $scope.Specification = "";

        $scope.Remarks = "";
        $scope.gridComparativeStatementDtlOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.isDisable = false;
        $('#RequisitionInfoModal').modal('hide');
    };

    $scope.GetItemInfo = function () {
        $scope.btnSaveValue = "Save";
        $scope.ItemName = $scope.frmComparativeStatement.ItemType.ItemName;
        $scope.Specification = $scope.frmComparativeStatement.ItemType.Specification;
        $scope.UnitMeasure = $scope.frmComparativeStatement.ItemType.UnitMeasure;
        $scope.MOQ = $scope.frmComparativeStatement.ItemType.MOQ;
        $scope.dptShortName = $scope.frmComparativeStatement.ItemType.DptShortName;
        $scope.Qty = $scope.frmComparativeStatement.ItemType.Qty;
        $scope.Remarks = $scope.frmComparativeStatement.ItemType.Remarks;
        $scope.uiID = $scope.frmComparativeStatement.ItemType.CSMstID;
        $http({
            method: "POST",
            url: MyApp.rootPath + "ComparativeStatementComments/GetCSDtlInfoByCsMstId",
            datatype: "json",
            data: { CSMstId: $scope.uiID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridComparativeStatementDtlOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $scope.GetDocinfo($scope.uiID);
    }

    var columnQuotationDtlInfo = [

        { name: 'ManufacturerName', displayName: "Manufacturer ", width: "150" },
        { name: 'SupplierName', displayName: "Supplier ", width: "150" },
        { name: 'LocalAgentName', displayName: "Local Agent", width: "150" },
        { name: 'AdlStatus', displayName: "Adl Status", width: "150" },
        { name: 'AdlComments', displayName: "Adl Comments", width: "150" },
        { name: 'AdlCommentsDate', displayName: "Adl Comments Date", visible: false },
        { name: 'TsdStatus', displayName: "Tsd Status", width: "100" },
        { name: 'TsdComments', displayName: "Tsd Comments", width: "100" },
        { name: 'TsdCommentsDate', displayName: "Tsd Comments Date", visible: false },

        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editgridComparativeStatementDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridComparativeStatementDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];
    $scope.gridComparativeStatementDtlOptions = {
        enableFiltering: true,
        enableCellEditing: false,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnQuotationDtlInfo
    };
    $scope.addItemgridComparativeStatementDtlOptions = function () {
        if (index != null) {
            $scope.gridComparativeStatementDtlOptions.data.splice(index, 1);
        }
        //var factoryFeedbackDateModal = convertToJSONDate($scope.FactoryFeedbackDateModal);
        //var tsdResponseDateModal = convertToJSONDate($scope.TsdResponseDateModal);
        $scope.gridComparativeStatementDtlOptions.data.push({
            ManufacturerName: $scope.ManufacturerNameModal, SupplierName: $scope.SupplierNameModal,
            LocalAgentName: $scope.LocalAgentNameModal, AdlComments: $scope.AdlCommentsModal,
            AdlStatus: $scope.AdlStatusModal, AdlCommentsDate: $scope.AdlCommentsDateModal,
            TsdCommentsDate: $scope.TsdCommentsDateModal, TsdStatus: $scope.TsdStatusModal,
            TsdComments: $scope.TsdCommentsModal
        });
        $scope.ManufacturerNameModal = "";
        $scope.SupplierNameModal = "";
        $scope.LocalAgentNameModal = "";
        $scope.AdlCommentsModal = "";
        $scope.AdlStatusModal = "";
        $scope.TsdStatusModal = "";
        $scope.TsdCommentsModal = "";
        $scope.AdlCommentsDateModal = "";
        $scope.TsdCommentsDateModal = "";
        index = null;
        $('#QuotationInfoModal').modal('hide');
    };
    $scope.editgridComparativeStatementDtlOptionsRow = function (row) {
        $scope.ManufacturerNameModal = "";
        $scope.SupplierNameModal = "";
        $scope.LocalAgentNameModal = "";
        $scope.AdlCommentsModal = "";
        $scope.AdlStatusModal = "";
        $scope.TsdStatusModal = "";
        $scope.TsdCommentsModal = "";
        $scope.AdlCommentsDateModal = "";
        $scope.TsdCommentsDateModal = "";
        $('#QuotationInfoModal').modal('show');
        $scope.ManufacturerNameModal = row.entity.ManufacturerName;
        $scope.SupplierNameModal = row.entity.SupplierName;
        $scope.LocalAgentNameModal = row.entity.LocalAgentName;
        //if ($scope.dptShortName == "ADL-RM") {
        //$scope.isADL = false;
        //$scope.isTsdRequired = "";
        $scope.AdlCommentsModal = row.entity.AdlComments == undefined ? undefined : row.entity.AdlComments;
        $scope.AdlStatusModal = row.entity.AdlStatus == undefined ? 'Yes' : row.entity.AdlStatus;
        $scope.AdlCommentsDateModal = row.entity.AdlCommentsDate;
        $scope.TsdCommentsDateModal = row.entity.TsdCommentsDate;
        $scope.TsdStatusModal = row.entity.TsdStatus;
        $scope.TsdCommentsModal = row.entity.TsdComments;
        //}

        //if ($scope.dptShortName == "TSD") {
        //    $scope.isTSD = false;
        //    $scope.isADLRequired = "";

        //    $scope.TsdStatusModal = row.entity.TsdStatus == undefined ? 'Yes' : row.entity.TsdStatus;
        //    $scope.TsdCommentsModal = row.entity.TsdComments == undefined ? undefined : row.entity.TsdComments;

        //    $scope.AdlCommentsModal = row.entity.AdlComments;
        //    $scope.AdlStatusModal = row.entity.AdlStatus;
        //}

        index = $scope.gridComparativeStatementDtlOptions.data.indexOf(row.entity);
    };
    $scope.deletegridComparativeStatementDtlOptionsRow = function (row) {
        index = $scope.gridComparativeStatementDtlOptions.data.indexOf(row.entity);
        $scope.gridComparativeStatementDtlOptions.data.splice(index, 1);
    };

    //**************************Docinfo************************************//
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
        //rowTemplate: rowDoc()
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
            var FolderName = 'TSDProjectWiseVendorInformation';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                 params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message != " ") {
                    //$('#TSDProjectWiseVendorInfoModal').modal('show');
                    //$scope.gridDocOptions.data = response.data;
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
    $scope.UploadDocument = function (FolderName, PrNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var prNo = $("#" + PrNoTxtFldId).val();
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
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

        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + prNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            //$scope.DocTrackNo = resposnse.TrackNo;
                            $scope.GetDocinfo($scope.uiID);
                            //toastr.success("Successfully Uploaded!");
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmComparativeStatement", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        //var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        //var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();
        //var fDate = new Date($scope.FinalizeDate.split("/").reverse().join("-"));
        //var finalizeDate = (fDate.getMonth() + 1) + '/' + fDate.getDate() + '/' + fDate.getFullYear();

        //$scope.TsdCSMst = {};
        //$scope.TsdCSMst.CSMstID = $scope.uiID;
        //$scope.TsdCSMst.ProjectNo = $scope.ProjectNo;
        //$scope.TsdCSMst.RequisitionNo = $scope.RequisitionNo;

        //$scope.TsdCSMst.RequisitionDate = requisitionDate;

        //$scope.TsdCSMst.FinalizeNo = $scope.FinalizeNo;
        //$scope.TsdCSMst.FinalizeDate = finalizeDate;
        //$scope.TsdCSMst.ItemTypeCode = $scope.frmComparativeStatement.ItemType.ItemTypeCode;
        //$scope.TsdCSMst.ItemName = $scope.ItemName;
        //$scope.TsdCSMst.MOQ = $scope.MOQ;
        //$scope.TsdCSMst.Qty = $scope.Qty;
        //$scope.TsdCSMst.Remarks = $scope.Remarks;

        var gridComparativeStatementDtlOptionsValue = $scope.gridComparativeStatementDtlOptions.data;

        if (gridComparativeStatementDtlOptionsValue.length > 0) {
            for (var i = gridComparativeStatementDtlOptionsValue.length - 1; i >= 0; i--) {
                if ((gridComparativeStatementDtlOptionsValue[i].AdlStatus === "" || gridComparativeStatementDtlOptionsValue[i].AdlStatus === null) || (gridComparativeStatementDtlOptionsValue[i].AdlComments === "" || gridComparativeStatementDtlOptionsValue[i].AdlComments === null)) {
                    //isValid = false;
                    toastr.warning("Enter your value according to the field!");
                    return false;
                }
            }
        } else {
            toastr.warning("Enter your value according to the field!");
            return false;
        }
        $http({
            method: "post",
            url: MyApp.rootPath + "ComparativeStatementComments/InsertOrUpdateComparativeStatement",
            datatype: "json",
            data: { CSMstID: $scope.uiID, tsdCSDtlDb: gridComparativeStatementDtlOptionsValue, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                // $scope.uiID = response.data.ID;
                // $scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.RequisitionNoPlaceholder = "";
        $scope.RequisitionNoClass = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisabled = false;
        $scope.isDisable = false;
        $scope.uiID = "";
        //$scope.uiCode = "";
        $scope.ProjectNo = "";
        $scope.RequisitionNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.RequisitionDate = "";
        $scope.FinalizeDate = "";
        $scope.RequisitionNo = "";

        $scope.RequisitionDate = "";

        $scope.FinalizeNo = "";
        $scope.FinalizeDate = "";
        $scope.frmComparativeStatement.ItemType = undefined;
        $scope.ItemName = "";
        $scope.UnitMeasure = "";
        $scope.MOQ = "";
        $scope.Qty = "";
        $scope.Specification = "";

        $scope.Remarks = "";

        $scope.gridComparativeStatementDtlOptions.data = [];
        $scope.gridRequisitionInfoOptions.data = [];
        $scope.gridAllProjectOptions.data = [];
        $scope.gridComparativeStatementOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.btnSaveValue = "Save";
        $scope.isTSD = true;
        $scope.isADL = false;
        $scope.isTSDRequired = "";
        $scope.isADLRequired = "required";
    };
});