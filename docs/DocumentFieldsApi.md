# .DocumentFieldsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createDocumentFields**](DocumentFieldsApi.md#createDocumentFields) | **POST** /public/v1/documents/{document_id}/fields | Create Document Fields
[**listDocumentFields**](DocumentFieldsApi.md#listDocumentFields) | **GET** /public/v1/documents/{document_id}/fields | List Document Fields
[**updateDocumentFieldsAssignment**](DocumentFieldsApi.md#updateDocumentFieldsAssignment) | **PATCH** /public/v1/documents/{document_id}/fields | Update Document Fields Assignment


# **createDocumentFields**
> DocumentFieldsCreateResponse createDocumentFields(documentFieldsCreateRequest)

Creates fields for a particular document. For CFR11-compliant workspaces (21 CFR Part 11),  signature fields must have a minimum size of 108×33.  Only fields positioned on a page can be created: `layout` is required, and created fields are returned with `placement` set to `absolute`. Inline fields returned by [List Document Fields](https://developers.pandadoc.com/reference/list-document-fields) are read-only and can\'t be created or copied with this endpoint. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentFieldsApi(configuration);

const body:pd_api.DocumentFieldsApiCreateDocumentFieldsRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // DocumentFieldsCreateRequest | The fields to create, each with its type and page `layout`. Multiple fields can be created in one request; every field is created in the `absolute` placement. 
  documentFieldsCreateRequest: {
    fields: [
      {
        fieldId: "fieldId_example",
        mergeField: "mergeField_example",
        type: "checkbox",
        assignedTo: "assignedTo_example",
        settings: {
          required: false,
          placeholder: "Enter value",
          masked: false,
          multiline: false,
          showValues: false,
          options: [
            {
              text: "Yes",
              position: {
                offsetX: 0,
                offsetY: 38,
              },
            },
          ],
        },
        layout: {
          page: 1,
          position: {
            offsetX: 0,
            offsetY: 184,
            anchorPoint: "topleft",
          },
          style: {
            width: 0,
            height: 0,
          },
        },
      },
    ],
  },
};

apiInstance.createDocumentFields(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentFieldsCreateRequest** | **DocumentFieldsCreateRequest**| The fields to create, each with its type and page &#x60;layout&#x60;. Multiple fields can be created in one request; every field is created in the &#x60;absolute&#x60; placement.  |
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


### Return type

**DocumentFieldsCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**404** | Not found |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDocumentFields**
> DocumentFieldsListResponse listDocumentFields()

Return the list of fields for a particular document.  By default, only fields positioned on a page (`absolute` placement) are returned. Use the `placement` query parameter to also include fields placed inline in the document content.  Inline fields: - have `placement` set to `inline`; - don\'t include `layout`; - are read-only for [Create Document Fields](https://developers.pandadoc.com/reference/create-document-fields). You can\'t create inline fields through the API, but you can assign them to recipients with [Update Document Fields Assignment](https://developers.pandadoc.com/reference/update-document-fields-assignment). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentFieldsApi(configuration);

const body:pd_api.DocumentFieldsApiListDocumentFieldsRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // DocumentFieldsPlacementFilterEnum | Filter fields by how they are placed in the document. Defaults to `absolute`, which keeps the existing behavior. Use `all` to return every field in the document.  (optional)
  placement: "absolute",
};

apiInstance.listDocumentFields(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined
 **placement** | **DocumentFieldsPlacementFilterEnum** | Filter fields by how they are placed in the document. Defaults to &#x60;absolute&#x60;, which keeps the existing behavior. Use &#x60;all&#x60; to return every field in the document.  | (optional) defaults to undefined


### Return type

**DocumentFieldsListResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDocumentFieldsAssignment**
> void updateDocumentFieldsAssignment(documentFieldsAssignmentUpdateRequest)

Assign, reassign, or unassign document fields to recipients. Supports bulk operations by accepting multiple field assignment items in a single request.  > 🚧 Before you start > > - The document must be in the \'Draft\' (`document.draft`) status. > - You must have the \'Can Edit Document\' permission. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentFieldsApi(configuration);

const body:pd_api.DocumentFieldsApiUpdateDocumentFieldsAssignmentRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // DocumentFieldsAssignmentUpdateRequest | A list of field assignment operations to apply to the document.
  documentFieldsAssignmentUpdateRequest: {
    fields: [
      {
        fieldId: "d6948f39-612a-4626-a439-ca9e0cbbda7c",
        assignedTo: "tf5dGS3Tmu3cj228ao6fnc",
      },
    ],
  },
};

apiInstance.updateDocumentFieldsAssignment(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentFieldsAssignmentUpdateRequest** | **DocumentFieldsAssignmentUpdateRequest**| A list of field assignment operations to apply to the document. |
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


### Return type

**void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No content |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

