// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import * as FormData from "form-data";
import { URLSearchParams } from 'url';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import { readRawBodyAndParse, tryParseRawBody } from '../pandadoc/httpErrorBody';
import {SecurityAuthentication} from '../auth/auth';


import { AuthenticationError } from '../models/AuthenticationError';
import { PermissionError } from '../models/PermissionError';
import { RequestError } from '../models/RequestError';
import { SmsOptOutChangelogListResponse } from '../models/SmsOptOutChangelogListResponse';
import { TooManyRequestsError } from '../models/TooManyRequestsError';

/**
 * no description
 */
export class CommunicationPreferencesApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * Retrieves a list of the most recent SMS opt-out changes for each phone numbers used in your workspace.  > 📘 You can filter results by time range using `timestamp_from` and `timestamp_to`. 
     * List Recent SMS Opt-Outs
     * @param timestampFrom The start of the timestamp.   If no timestamp is provided, 1 hour before the current time will be used. 
     * @param timestampTo The end of the timestamp range.   If no timestamp is provided the current time will be used. 
     */
    public async listRecentSmsOptOuts(timestampFrom?: Date, timestampTo?: Date, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;



        // Path Params
        const localVarPath = '/public/v1/sms-opt-outs';

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (timestampFrom !== undefined) {
            requestContext.setQueryParam("timestamp_from", ObjectSerializer.serialize(timestampFrom, "Date", "date-time"));
        }

        // Query Params
        if (timestampTo !== undefined) {
            requestContext.setQueryParam("timestamp_to", ObjectSerializer.serialize(timestampTo, "Date", "date-time"));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["apiKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["oauth2"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

}

export class CommunicationPreferencesApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to listRecentSmsOptOuts
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async listRecentSmsOptOutsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<SmsOptOutChangelogListResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: SmsOptOutChangelogListResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "SmsOptOutChangelogListResponse", ""
            ) as SmsOptOutChangelogListResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: RequestError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "RequestError", ""
            ) as RequestError;
            throw new ApiException<RequestError>(response.httpStatusCode, "Bad Request", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("401", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: AuthenticationError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "AuthenticationError", ""
            ) as AuthenticationError;
            throw new ApiException<AuthenticationError>(response.httpStatusCode, "Authentication error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: PermissionError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "PermissionError", ""
            ) as PermissionError;
            throw new ApiException<PermissionError>(response.httpStatusCode, "Permission error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: TooManyRequestsError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "TooManyRequestsError", ""
            ) as TooManyRequestsError;
            throw new ApiException<TooManyRequestsError>(response.httpStatusCode, "Too Many Requests", body, response.headers, rawBody, rawBodyParsed);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: SmsOptOutChangelogListResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "SmsOptOutChangelogListResponse", ""
            ) as SmsOptOutChangelogListResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        const rawBodyAny: string | Buffer | undefined = await response.getBodyAsAny();
        let rawBody: string | undefined = undefined;
        let rawBodyParsed: any = rawBodyAny;
        if (typeof rawBodyAny === "string") {
            rawBody = rawBodyAny;
            rawBodyParsed = tryParseRawBody(rawBodyAny, contentType);
        }
        throw new ApiException<string | Buffer | undefined>(response.httpStatusCode, "Unknown API Status Code!", rawBodyAny, response.headers, rawBody, rawBodyParsed);
    }

}

